1. **Fix `tokenizeParagraph` in `Reader.jsx`**
   - Update `split(/(\s+)/)` to `split(/(\s+|—|-)/)` to properly handle em-dashes and en-dashes as token delimiters.
   - Update `clean` function to `t.replace(/[.,!?;:"'()*\\[\\]“”«»—\-]/g, '').trim().toLowerCase()`.
   - Update the whitespace check `/^\s+$/.test(token)` to `/^(\s+|—|-)$/.test(token)`.
   - Ensure `cleanToken` matching skips over spaces/dashes correctly.

2. **Improve performance in `InteractiveWord` and `Paragraph`**
   - Wrap `tokenizeParagraph` inside `useMemo` in `Paragraph` to prevent re-tokenization on every render.
   - Wrap `InteractiveWord` in `React.memo` to prevent re-rendering all words when `activeWordId` changes.
   - Pass `isOpen` and `wordIndexId` explicitly to `InteractiveWord` instead of letting it compute `isOpen = activeWordId === wordIndex`.

3. **Ensure dictionary lookup logic handles edge cases properly**
   - In `InteractiveWord`, update the `lookupKey` logic to use the same robust `clean` replacement so punctuation and quotes are completely stripped before looking up the word in the dictionary or translation API.

4. **Fix Tooltips overlapping (only one open at a time)**
   - The current logic has `activeWordId` state in `Reader`, which should naturally enforce one open at a time. However, due to performance issues, it might have felt janky. Making words `React.memo` will make opening/closing instant.

5. **Fix Code Quality Issues**
   - Import `useMemo` and extract the inline `clean` logic to a stable reusable function to ensure consistency across the file.

6. **Pre-commit Steps**
   - Complete pre-commit steps to ensure proper testing, verification, review, and reflection are done.

7. **Submit**
   - Submit the change with a descriptive commit message.
