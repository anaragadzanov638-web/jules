import localforage from 'localforage';
import { supabase } from './supabaseClient';

// Helper to get or create a unique device ID for anonymous cloud sync
function getDeviceId() {
  let id = localStorage.getItem('dictionary_device_id');
  if (!id) {
    id = crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2) + Date.now().toString(36);
    localStorage.setItem('dictionary_device_id', id);
  }
  return id;
}

export async function translateWordAPI(word) {
  try {
    const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(word)}&langpair=en|ru`);
    const data = await res.json();
    if (data && data.responseData && data.responseData.translatedText) {
      return data.responseData.translatedText;
    }
    return "Перевод не найден";
  } catch (e) {
    console.error(e);
    return "Ошибка сети";
  }
}

export async function saveWordToDictionary(word, translation, context) {
  const deviceId = getDeviceId();
  const wordData = {
    device_id: deviceId,
    word,
    translation,
    context,
    added_at: new Date().toISOString()
  };

  // 1. Try saving to Supabase
  let supabaseSuccess = false;
  try {
    const { error } = await supabase
      .from('dictionary')
      .insert([wordData]);
    
    if (!error) {
      supabaseSuccess = true;
      console.log('Word synced to Supabase successfully');
    } else {
      console.warn('Supabase insertion error:', error.message);
    }
  } catch (e) {
    console.error('Failed to sync to Supabase:', e);
  }

  // 2. Always fallback/save to LocalForage for offline-first backup
  try {
    let dict = await localforage.getItem('user_dictionary');
    if (!dict) dict = [];
    
    if (!dict.find(item => item.word.toLowerCase() === word.toLowerCase())) {
      dict.push({
        word,
        translation,
        context,
        addedAt: wordData.added_at,
        synced: supabaseSuccess
      });
      await localforage.setItem('user_dictionary', dict);
      return true;
    }
    return false; // Already exists locally
  } catch (e) {
    console.error("Error saving word locally:", e);
    return false;
  }
}

export async function getUserDictionary() {
  const deviceId = getDeviceId();
  
  // 1. Try loading from Supabase
  try {
    const { data, error } = await supabase
      .from('dictionary')
      .select('*')
      .eq('device_id', deviceId)
      .order('added_at', { ascending: false });

    if (!error && data) {
      // Sync localForage with Supabase data so they are matching
      const mappedData = data.map(item => ({
        word: item.word,
        translation: item.translation,
        context: item.context,
        addedAt: item.added_at,
        synced: true
      }));
      await localforage.setItem('user_dictionary', mappedData);
      return mappedData;
    }
    console.warn('Supabase fetch error, using local database:', error?.message);
  } catch (e) {
    console.error('Failed to fetch from Supabase:', e);
  }

  // 2. Fallback to LocalForage
  const localDict = await localforage.getItem('user_dictionary');
  return localDict || [];
}

export async function deleteWordFromDictionary(word) {
  try {
    let dict = await localforage.getItem('user_dictionary');
    if (dict) {
      const filtered = dict.filter(item => item.word.toLowerCase() !== word.toLowerCase());
      await localforage.setItem('user_dictionary', filtered);
    }
    
    // Also try to delete from Supabase if we have a deviceId
    const deviceId = localStorage.getItem('dictionary_device_id');
    if (deviceId) {
      await supabase
        .from('dictionary')
        .delete()
        .match({ device_id: deviceId, word: word });
    }
    return true;
  } catch (e) {
    console.error("Failed to delete word", e);
    return false;
  }
}
