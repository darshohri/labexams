(() => {
  // =========================================================
  // 1. STORAGE HELPERS & STATE
  // =========================================================
  function saveStorage(storage, key, val) {
    try {
      storage.setItem(key, val);
    } catch (_) {}
  }

  function loadStorage(storage, key) {
    try {
      return storage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  const files = Array.isArray(window.WDD_FILES) ? window.WDD_FILES : [];
  const savedFileId = loadStorage(sessionStorage, 'nppActiveFileId');
  let activeFileId = files.some(f => f.id === savedFileId)
    ? savedFileId
    : (files.length > 0 ? files[0].id : null);
  let searchQuery = '';
  let nppTheme = loadStorage(localStorage, 'nppTheme') === 'dark' ? 'dark' : 'light';
  let isCodeHidden = true;
  let activeLineNumber = 1;
  let copyToastTimer = null;
  let hiddenIndexText = '';
  const shownTextById = Object.create(null);

  const nppWindow = document.getElementById('nppWindow');
  const nppThemeToggle = document.getElementById('nppThemeToggle');
  const nppThemeIcon = document.getElementById('nppThemeIcon');
  const nppThemeLabel = document.getElementById('nppThemeLabel');
  const nppCopyBtn = document.getElementById('nppCopyBtn');
  const nppCopyAllBtn = document.getElementById('nppCopyAllBtn');
  const nppToolbarCopyIcon = document.getElementById('nppToolbarCopyIcon');
  const nppOutputBtn = document.getElementById('nppOutputBtn');
  const nppHideBtn = document.getElementById('nppHideBtn');
  const nppToolbarEyeBtn = document.getElementById('nppToolbarEyeBtn');
  const nppCopyToast = document.getElementById('nppCopyToast');
  const nppFileSearch = document.getElementById('nppFileSearch');
  const nppSearchClear = document.getElementById('nppSearchClear');
  const nppSearchMeta = document.getElementById('nppSearchMeta');
  const nppTabBar = document.getElementById('nppTabBar');
  const nppLineNums = document.getElementById('nppLineNums');
  const nppFoldCol = document.getElementById('nppFoldCol');
  const nppCodeArea = document.getElementById('nppCodeArea');
  const nppCodeEditor = document.getElementById('nppCodeEditor');
  const nppStatusLang = document.getElementById('nppStatusLang');
  const nppStatusLength = document.getElementById('nppStatusLength');
  const nppStatusPos = document.getElementById('nppStatusPos');

  // =========================================================
  // 2. SAFE HTML ESCAPING & LINE-BY-LINE SYNTAX HIGHLIGHTER
  // =========================================================
  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function highlightCssValue(val) {
    let out = '';
    let i = 0;
    while (i < val.length) {
      if (val[i] === '#' && /[0-9a-fA-F]/.test(val[i + 1] || '')) {
        let j = i + 1;
        while (j < val.length && /[0-9a-fA-F]/.test(val[j])) j++;
        out += `<span class="tok-number">${escapeHtml(val.slice(i, j))}</span>`;
        i = j;
        continue;
      }
      if (/\d/.test(val[i])) {
        let j = i;
        while (j < val.length && /[\d.]/.test(val[j])) j++;
        while (j < val.length && /[a-zA-Z%]/.test(val[j])) j++;
        out += `<span class="tok-number">${escapeHtml(val.slice(i, j))}</span>`;
        i = j;
        continue;
      }
      out += escapeHtml(val[i]);
      i++;
    }
    return out;
  }

  function highlightCssLine(line) {
    if (line === '') return ' ';
    const commentIdx = line.indexOf('/*');
    let codePart = line;
    let commentPart = '';
    if (commentIdx !== -1) {
      codePart = line.slice(0, commentIdx);
      commentPart = `<span class="tok-comment">${escapeHtml(line.slice(commentIdx))}</span>`;
    }

    const propMatch = codePart.match(/^(\s*)([a-zA-Z-]+)(\s*:\s*)(.*)$/);
    if (propMatch) {
      const [, indent, prop, colon, rest] = propMatch;
      return `${escapeHtml(indent)}<span class="tok-css-prop">${escapeHtml(prop)}</span>${escapeHtml(colon)}${highlightCssValue(rest)}${commentPart}`;
    }

    const selMatch = codePart.match(/^(\s*)([.#@][a-zA-Z0-9_\s,.:()-]+)(\s*\{.*)$/);
    if (selMatch) {
      const [, indent, sel, braceRest] = selMatch;
      return `${escapeHtml(indent)}<span class="tok-tag">${escapeHtml(sel)}</span>${escapeHtml(braceRest)}${commentPart}`;
    }

    const multiSelMatch = codePart.match(/^(\s*)([.#][a-zA-Z0-9_-]+)(,\s*)$/);
    if (multiSelMatch) {
      const [, indent, sel, comma] = multiSelMatch;
      return `${escapeHtml(indent)}<span class="tok-tag">${escapeHtml(sel)}</span>${escapeHtml(comma)}${commentPart}`;
    }

    return `${escapeHtml(codePart)}${commentPart}` || ' ';
  }

  function highlightJsLine(line) {
    if (line === '') return ' ';
    let result = '';
    let i = 0;
    const keywords = new Set([
      'function', 'var', 'let', 'const', 'if', 'else', 'return',
      'true', 'false', 'null', 'for', 'while', 'new', 'document'
    ]);

    while (i < line.length) {
      if (line[i] === '/' && line[i + 1] === '*') {
        const endIdx = line.indexOf('*/', i + 2);
        if (endIdx === -1) {
          result += `<span class="tok-comment">${escapeHtml(line.slice(i))}</span>`;
          break;
        }
        result += `<span class="tok-comment">${escapeHtml(line.slice(i, endIdx + 2))}</span>`;
        i = endIdx + 2;
        continue;
      }
      if (line[i] === '/' && line[i + 1] === '/') {
        result += `<span class="tok-comment">${escapeHtml(line.slice(i))}</span>`;
        break;
      }
      if (line[i] === '"' || line[i] === "'" || line[i] === '`') {
        const quote = line[i];
        let j = i + 1;
        while (j < line.length && line[j] !== quote) {
          if (line[j] === '\\') j++;
          j++;
        }
        const strToken = line.slice(i, Math.min(j + 1, line.length));
        result += `<span class="tok-string">${escapeHtml(strToken)}</span>`;
        i = j + 1;
        continue;
      }
      if (/[a-zA-Z_$]/.test(line[i])) {
        let j = i;
        while (j < line.length && /[a-zA-Z0-9_$]/.test(line[j])) j++;
        const word = line.slice(i, j);
        result += keywords.has(word)
          ? `<span class="tok-keyword">${escapeHtml(word)}</span>`
          : escapeHtml(word);
        i = j;
        continue;
      }
      if (/\d/.test(line[i])) {
        let j = i;
        while (j < line.length && /\d/.test(line[j])) j++;
        result += `<span class="tok-number">${escapeHtml(line.slice(i, j))}</span>`;
        i = j;
        continue;
      }
      result += escapeHtml(line[i]);
      i++;
    }
    return result;
  }

  function highlightTagChunk(tagStr) {
    const doctypeMatch = tagStr.match(/^<!DOCTYPE[\s\S]*>$/i);
    if (doctypeMatch) {
      return `<span class="tok-doctype">${escapeHtml(tagStr)}</span>`;
    }

    let out = '';
    let i = 0;
    const len = tagStr.length;

    if (tagStr.startsWith('</')) {
      out += `<span class="tok-bracket">${escapeHtml('</')}</span>`;
      i = 2;
    } else if (tagStr.startsWith('<')) {
      out += `<span class="tok-bracket">${escapeHtml('<')}</span>`;
      i = 1;
    }

    let nameEnd = i;
    while (nameEnd < len && /[a-zA-Z0-9:-]/.test(tagStr[nameEnd])) {
      nameEnd++;
    }
    if (nameEnd > i) {
      out += `<span class="tok-tag">${escapeHtml(tagStr.slice(i, nameEnd))}</span>`;
      i = nameEnd;
    }

    while (i < len) {
      if (tagStr.slice(i) === '/>' || tagStr.slice(i) === '>') {
        out += `<span class="tok-bracket">${escapeHtml(tagStr.slice(i))}</span>`;
        break;
      }
      if (/\s/.test(tagStr[i])) {
        out += escapeHtml(tagStr[i]);
        i++;
        continue;
      }
      if (tagStr[i] === '"' || tagStr[i] === "'") {
        const quote = tagStr[i];
        let j = i + 1;
        while (j < len && tagStr[j] !== quote) j++;
        const strVal = tagStr.slice(i, Math.min(j + 1, len));
        out += `<span class="tok-string">${escapeHtml(strVal)}</span>`;
        i = j + 1;
        continue;
      }
      if (tagStr[i] === '=') {
        out += '=';
        i++;
        continue;
      }
      if (/[a-zA-Z0-9_:-]/.test(tagStr[i])) {
        let j = i;
        while (j < len && /[a-zA-Z0-9_:-]/.test(tagStr[j])) j++;
        out += `<span class="tok-attr">${escapeHtml(tagStr.slice(i, j))}</span>`;
        i = j;
        continue;
      }
      out += escapeHtml(tagStr[i]);
      i++;
    }

    return out;
  }

  function highlightHtmlCode(code) {
    const lines = code.split('\n');
    let inComment = false;
    let inStyle = false;
    let inScript = false;
    let sectionMode = 'html';

    return lines.map((line) => {
      const trimmed = line.trim();
      if (/^<!--\s*=+.*\.html\b.*=+\s*-->$/i.test(trimmed)) {
        sectionMode = 'html';
        inComment = false;
        inStyle = false;
        inScript = false;
        return `<span class="tok-comment tok-section-comment">${escapeHtml(line)}</span>`;
      }
      if (/^\/\*\s*=+.*\.js\b.*=+\s*\*\/$/i.test(trimmed)) {
        sectionMode = 'js';
        inComment = false;
        inStyle = false;
        inScript = false;
        return `<span class="tok-comment tok-section-comment">${escapeHtml(line)}</span>`;
      }
      if (/^\/\*\s*=+.*\.css\b.*=+\s*\*\/$/i.test(trimmed)) {
        sectionMode = 'css';
        inComment = false;
        inStyle = false;
        inScript = false;
        return `<span class="tok-comment tok-section-comment">${escapeHtml(line)}</span>`;
      }

      if (sectionMode === 'js') {
        return highlightJsLine(line);
      }
      if (sectionMode === 'css') {
        return highlightCssLine(line);
      }

      if (inStyle) {
        const endStyleIdx = line.toLowerCase().indexOf('</style>');
        if (endStyleIdx !== -1) {
          inStyle = false;
          const before = line.slice(0, endStyleIdx);
          const after = line.slice(endStyleIdx);
          return highlightCssLine(before) + highlightTagChunk(after);
        }
        return highlightCssLine(line);
      }

      if (inScript) {
        const endScriptIdx = line.toLowerCase().indexOf('</script>');
        if (endScriptIdx !== -1) {
          inScript = false;
          const before = line.slice(0, endScriptIdx);
          const after = line.slice(endScriptIdx);
          return highlightJsLine(before) + highlightTagChunk(after);
        }
        return highlightJsLine(line);
      }

      let out = '';
      let i = 0;
      while (i < line.length) {
        if (inComment) {
          const endIdx = line.indexOf('-->', i);
          if (endIdx === -1) {
            out += `<span class="tok-comment">${escapeHtml(line.slice(i))}</span>`;
            i = line.length;
          } else {
            out += `<span class="tok-comment">${escapeHtml(line.slice(i, endIdx + 3))}</span>`;
            inComment = false;
            i = endIdx + 3;
          }
          continue;
        }

        if (line.startsWith('<!--', i)) {
          const endIdx = line.indexOf('-->', i + 4);
          if (endIdx === -1) {
            out += `<span class="tok-comment">${escapeHtml(line.slice(i))}</span>`;
            inComment = true;
            i = line.length;
          } else {
            out += `<span class="tok-comment">${escapeHtml(line.slice(i, endIdx + 3))}</span>`;
            i = endIdx + 3;
          }
          continue;
        }

        if (line[i] === '<') {
          const closeIdx = line.indexOf('>', i);
          if (closeIdx !== -1) {
            const tagText = line.slice(i, closeIdx + 1);
            out += highlightTagChunk(tagText);
            if (/^<\/style\b/i.test(tagText)) {
              inStyle = false;
            } else if (/^<\/script\b/i.test(tagText)) {
              inScript = false;
            } else if (/^<style\b/i.test(tagText) && !tagText.endsWith('/>')) {
              inStyle = true;
            } else if (/^<script\b/i.test(tagText) && !tagText.endsWith('/>')) {
              inScript = true;
            }
            i = closeIdx + 1;
            continue;
          }
        }

        const nextLt = line.indexOf('<', i);
        const textEnd = nextLt === -1 ? line.length : nextLt;
        out += escapeHtml(line.slice(i, textEnd));
        i = textEnd;
      }

      return out === '' ? ' ' : out;
    });
  }

  function highlightCCode(code) {
    const lines = code.split('\n');
    let inBlockComment = false;
    const cKeywords = new Set([
      'int', 'char', 'float', 'double', 'void', 'long', 'short', 'unsigned',
      'signed', 'struct', 'typedef', 'enum', 'union', 'const', 'static',
      'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default',
      'break', 'continue', 'return', 'sizeof', 'NULL'
    ]);

    return lines.map((line) => {
      if (line === '') return ' ';
      if (/^\/\*\s*=+.*=+\s*\*\/$/.test(line.trim())) {
        return `<span class="tok-comment tok-section-comment">${escapeHtml(line)}</span>`;
      }
      let out = '';
      let i = 0;
      const len = line.length;

      while (i < len) {
        if (inBlockComment) {
          const endIdx = line.indexOf('*/', i);
          if (endIdx === -1) {
            out += `<span class="tok-comment">${escapeHtml(line.slice(i))}</span>`;
            i = len;
          } else {
            out += `<span class="tok-comment">${escapeHtml(line.slice(i, endIdx + 2))}</span>`;
            inBlockComment = false;
            i = endIdx + 2;
          }
          continue;
        }

        if (i === 0 && /^\s*#/.test(line)) {
          const directiveMatch = line.match(/^(\s*#[a-zA-Z_]+)(.*)$/);
          if (directiveMatch) {
            out += `<span class="tok-keyword">${escapeHtml(directiveMatch[1])}</span>`;
            const rest = directiveMatch[2];
            const includeMatch = rest.match(/^(\s*)(<[^>]+>|"[^"]+")(.*)$/);
            if (includeMatch) {
              out += `${escapeHtml(includeMatch[1])}<span class="tok-string">${escapeHtml(includeMatch[2])}</span>${escapeHtml(includeMatch[3])}`;
            } else {
              out += escapeHtml(rest);
            }
            break;
          }
        }

        if (line[i] === '/' && line[i + 1] === '*') {
          const endIdx = line.indexOf('*/', i + 2);
          if (endIdx === -1) {
            out += `<span class="tok-comment">${escapeHtml(line.slice(i))}</span>`;
            inBlockComment = true;
            i = len;
          } else {
            out += `<span class="tok-comment">${escapeHtml(line.slice(i, endIdx + 2))}</span>`;
            i = endIdx + 2;
          }
          continue;
        }

        if (line[i] === '/' && line[i + 1] === '/') {
          out += `<span class="tok-comment">${escapeHtml(line.slice(i))}</span>`;
          break;
        }

        if (line[i] === '"' || line[i] === "'") {
          const quote = line[i];
          let j = i + 1;
          while (j < len && line[j] !== quote) {
            if (line[j] === '\\') j++;
            j++;
          }
          const strToken = line.slice(i, Math.min(j + 1, len));
          out += `<span class="tok-string">${escapeHtml(strToken)}</span>`;
          i = j + 1;
          continue;
        }

        if (/[a-zA-Z_]/.test(line[i])) {
          let j = i;
          while (j < len && /[a-zA-Z0-9_]/.test(line[j])) j++;
          const word = line.slice(i, j);
          out += cKeywords.has(word)
            ? `<span class="tok-keyword">${escapeHtml(word)}</span>`
            : escapeHtml(word);
          i = j;
          continue;
        }

        if (/\d/.test(line[i])) {
          let j = i;
          while (j < len && /[\d.]/.test(line[j])) j++;
          out += `<span class="tok-number">${escapeHtml(line.slice(i, j))}</span>`;
          i = j;
          continue;
        }

        out += escapeHtml(line[i]);
        i++;
      }

      return out === '' ? ' ' : out;
    });
  }

  // =========================================================
  // 3. SEARCH ORDERING & TABS RENDERING
  // =========================================================
  function getOrderedFiles(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
      return files.map((file, idx) => ({
        file,
        matched: false,
        dimmed: false,
        score: idx
      }));
    }

    const scored = files.map((file, idx) => {
      const lowerName = file.name.toLowerCase();
      let rank = 3;
      if (lowerName === q) {
        rank = 0;
      } else if (lowerName.startsWith(q)) {
        rank = 1;
      } else if (lowerName.includes(q)) {
        rank = 2;
      }
      return {
        file,
        matched: rank < 3,
        dimmed: rank === 3,
        rank,
        idx
      };
    });

    scored.sort((a, b) => {
      if (a.rank !== b.rank) return a.rank - b.rank;
      return a.idx - b.idx;
    });

    return scored;
  }

  function createTabIconsHtml() {
    return `<img class="npp-tab-disk" src="icons/standard/tabbar/saved.ico" alt="" aria-hidden="true">`;
  }

  function createTabEndIconsHtml() {
    const folder = nppTheme === 'dark' ? 'dark' : 'standard';
    return `<img class="npp-tab-pin" src="icons/${folder}/tabbar/pinTabButton.ico" alt="" aria-hidden="true"><img class="npp-tab-close-img" src="icons/${folder}/tabbar/closeTabButton.ico" alt="" aria-hidden="true">`;
  }

  function renderTabs() {
    if (isCodeHidden) {
      nppSearchMeta.textContent = '1 file';
      nppTabBar.innerHTML = '';

      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'npp-tab active';
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-selected', 'true');
      tab.innerHTML = `${createTabIconsHtml()}<span>index.html</span>${createTabEndIconsHtml()}`;
      nppTabBar.appendChild(tab);
      return;
    }

    const ordered = getOrderedFiles(searchQuery);
    const matchCount = ordered.filter(item => item.matched).length;

    if (!searchQuery.trim()) {
      nppSearchMeta.textContent = `${files.length} files`;
    } else if (matchCount > 0) {
      nppSearchMeta.textContent = `${matchCount} match${matchCount === 1 ? '' : 'es'} moved first`;
    } else {
      nppSearchMeta.textContent = 'No matching file name';
    }

    nppTabBar.innerHTML = '';

    ordered.forEach(({ file, matched, dimmed }) => {
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'npp-tab';
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-selected', String(file.id === activeFileId));
      if (file.id === activeFileId) tab.classList.add('active');
      if (matched) tab.classList.add('matched');
      if (dimmed) tab.classList.add('dimmed');

      tab.innerHTML = `${createTabIconsHtml()}<span>${escapeHtml(file.name)}</span>${createTabEndIconsHtml()}`;

      tab.addEventListener('click', () => {
        activeFileId = file.id;
        saveStorage(sessionStorage, 'nppActiveFileId', activeFileId);
        activeLineNumber = 1;
        renderTabs();
        renderEditor();
      });

      nppTabBar.appendChild(tab);
    });
  }

  // =========================================================
  // 4. EDITOR & STATUS BAR RENDERING
  // =========================================================
  function isFoldStartLine(rawLine, isCFile = false) {
    const trimmed = rawLine.trim();
    if (isCFile) {
      if (trimmed.startsWith('/*') && !trimmed.includes('*/')) return true;
      return trimmed === '{' || (trimmed.endsWith('{') && !trimmed.includes('}'));
    }
    if (!trimmed.startsWith('<') || trimmed.startsWith('</') || trimmed.startsWith('<!')) {
      return false;
    }
    const tagMatch = trimmed.match(/^<([a-zA-Z0-9]+)/);
    if (!tagMatch) return false;
    const tag = tagMatch[1].toLowerCase();
    const voidTags = new Set(['br', 'hr', 'img', 'input', 'meta', 'link']);
    if (voidTags.has(tag)) return false;
    return !trimmed.includes(`</${tag}>`);
  }

  function getActiveFile() {
    return files.find(f => f.id === activeFileId) || files[0] || null;
  }

  function getActiveBufferText(file) {
    if (isCodeHidden) {
      return hiddenIndexText;
    }
    if (!file) return '';
    return shownTextById[file.id] !== undefined ? shownTextById[file.id] : file.code;
  }

  function updateStatusPosition(text, lineNum, colNum = 1) {
    const lines = text.split('\n');
    const clampedLine = Math.max(1, Math.min(lineNum, lines.length));
    const clampedCol = Math.max(1, Math.min(colNum, (lines[clampedLine - 1] || '').length + 1));
    let pos = clampedCol;
    for (let i = 0; i < clampedLine - 1; i++) {
      pos += lines[i].length + 2;
    }
    nppStatusPos.innerHTML = `Ln : ${clampedLine} &nbsp;&nbsp; Col : ${clampedCol} &nbsp;&nbsp; Pos : ${pos}`;
  }

  function getCaretLineCol(textarea) {
    const pos = textarea ? textarea.selectionStart || 0 : 0;
    const before = textarea ? textarea.value.slice(0, pos) : '';
    const parts = before.split('\n');
    return {
      line: parts.length,
      col: parts[parts.length - 1].length + 1
    };
  }

  function syncActiveLineFromEditor() {
    if (!nppCodeEditor) return;
    const { line, col } = getCaretLineCol(nppCodeEditor);
    activeLineNumber = line;
    const prevActive = nppCodeArea.querySelector('.npp-line.active-line');
    if (prevActive) prevActive.classList.remove('active-line');
    const lineEls = nppCodeArea.children;
    if (lineEls[line - 1]) {
      lineEls[line - 1].classList.add('active-line');
    }
    updateStatusPosition(nppCodeEditor.value, line, col);
  }

  function renderEditor(syncEditorValue = true) {
    const file = getActiveFile();
    const bufferText = getActiveBufferText(file);
    nppStatusLang.textContent = (file && file.language) || 'Hyper Text Markup Language file';
    nppCodeArea.classList.toggle('is-hidden', isCodeHidden);
    if (nppCodeEditor) {
      nppCodeEditor.classList.toggle('is-hidden-mode', isCodeHidden);
      if (syncEditorValue && nppCodeEditor.value !== bufferText) {
        nppCodeEditor.value = bufferText;
      }
    }

    const isCFile = Boolean(file && file.language === 'C source file');
    const bufferLines = bufferText.split('\n');
    const totalLines = Math.max(1, bufferLines.length);
    const highlightedLines = isCodeHidden
      ? null
      : (isCFile ? highlightCCode(bufferText) : highlightHtmlCode(bufferText));

    activeLineNumber = Math.max(1, Math.min(activeLineNumber, totalLines));
    nppStatusLength.innerHTML = `length : ${bufferText.length} &nbsp;&nbsp; lines : ${totalLines}`;
    const caret = nppCodeEditor && !syncEditorValue
      ? getCaretLineCol(nppCodeEditor)
      : { line: activeLineNumber, col: 1 };
    updateStatusPosition(bufferText, caret.line, caret.col);

    const numsFrag = document.createDocumentFragment();
    const foldFrag = document.createDocumentFragment();
    const codeFrag = document.createDocumentFragment();

    for (let idx = 0; idx < totalLines; idx++) {
      const lineNum = idx + 1;
      const rawLine = bufferLines[idx] !== undefined ? bufferLines[idx] : '';

      const numDiv = document.createElement('div');
      numDiv.className = 'npp-line-num';
      numDiv.textContent = String(lineNum);
      numsFrag.appendChild(numDiv);

      const foldDiv = document.createElement('div');
      foldDiv.className = 'npp-fold-cell';
      if (!isCodeHidden && isFoldStartLine(rawLine, isCFile)) {
        const box = document.createElement('span');
        box.className = 'npp-fold-box';
        box.textContent = '-';
        foldDiv.appendChild(box);
      } else {
        const vline = document.createElement('span');
        vline.className = 'npp-fold-vline';
        foldDiv.appendChild(vline);
      }
      foldFrag.appendChild(foldDiv);

      const codeDiv = document.createElement('div');
      codeDiv.className = 'npp-line';
      if (lineNum === activeLineNumber) {
        codeDiv.classList.add('active-line');
      }
      if (isCodeHidden) {
        codeDiv.textContent = ' ';
      } else {
        codeDiv.innerHTML = highlightedLines[idx] || ' ';
      }
      codeFrag.appendChild(codeDiv);
    }

    nppLineNums.innerHTML = '';
    nppFoldCol.innerHTML = '';
    nppCodeArea.innerHTML = '';

    nppLineNums.appendChild(numsFrag);
    nppFoldCol.appendChild(foldFrag);
    nppCodeArea.appendChild(codeFrag);
  }

  if (nppCodeEditor) {
    nppCodeEditor.addEventListener('input', () => {
      if (isCodeHidden) {
        hiddenIndexText = nppCodeEditor.value;
      } else {
        const file = getActiveFile();
        if (!file) return;
        shownTextById[file.id] = nppCodeEditor.value;
      }
      activeLineNumber = getCaretLineCol(nppCodeEditor).line;
      renderEditor(false);
    });

    nppCodeEditor.addEventListener('click', syncActiveLineFromEditor);
    nppCodeEditor.addEventListener('keyup', (e) => {
      if (e.key !== 'Escape') syncActiveLineFromEditor();
    });
    nppCodeEditor.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        const start = nppCodeEditor.selectionStart;
        const end = nppCodeEditor.selectionEnd;
        const val = nppCodeEditor.value;
        nppCodeEditor.value = val.slice(0, start) + '    ' + val.slice(end);
        nppCodeEditor.selectionStart = nppCodeEditor.selectionEnd = start + 4;
        nppCodeEditor.dispatchEvent(new Event('input'));
      } else if (e.key === 'Escape') {
        nppCodeEditor.blur();
      }
    });
  }

  // =========================================================
  // 5. NOTEPAD++ LIGHT / DARK THEME TOGGLE (BUTTON & 'T' KEY)
  // =========================================================
  function applyNppTheme(theme) {
    nppTheme = theme === 'dark' ? 'dark' : 'light';
    saveStorage(localStorage, 'nppTheme', nppTheme);
    nppWindow.setAttribute('data-npp-theme', nppTheme);
    if (nppTheme === 'dark') {
      nppThemeIcon.textContent = '☀️';
      nppThemeLabel.textContent = 'Light Theme';
    } else {
      nppThemeIcon.textContent = '🌙';
      nppThemeLabel.textContent = 'Dark Theme';
    }
    const themeImgs = document.querySelectorAll('img[data-light][data-dark]');
    themeImgs.forEach((img) => {
      img.src = nppTheme === 'dark' ? img.getAttribute('data-dark') : img.getAttribute('data-light');
    });
    renderTabs();
  }

  function toggleNppTheme() {
    applyNppTheme(nppTheme === 'light' ? 'dark' : 'light');
  }

  nppThemeToggle.addEventListener('click', toggleNppTheme);

  // =========================================================
  // 6. CLIPBOARD COPY & OUTPUT PREVIEW FEATURES
  // =========================================================
  function fallbackCopyText(text) {
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('aria-hidden', 'true');
    helper.style.position = 'fixed';
    helper.style.top = '0';
    helper.style.left = '0';
    helper.style.width = '1px';
    helper.style.height = '1px';
    helper.style.padding = '0';
    helper.style.border = 'none';
    helper.style.outline = 'none';
    helper.style.boxShadow = 'none';
    helper.style.background = 'transparent';
    helper.style.opacity = '0';
    document.body.appendChild(helper);

    try {
      helper.focus({ preventScroll: true });
    } catch (_) {
      helper.focus();
    }
    helper.select();
    try {
      helper.setSelectionRange(0, text.length);
    } catch (_) {}

    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (_) {
      ok = false;
    }
    document.body.removeChild(helper);
    return ok;
  }

  function showCopyFeedback(btn, defaultLabel, toastMsg, copied) {
    const labelSpan = btn ? btn.querySelector('span') : null;
    if (labelSpan) labelSpan.textContent = copied ? 'Copied!' : defaultLabel;
    if (btn) btn.classList.toggle('copied', copied);
    nppCopyToast.textContent = copied ? toastMsg : 'Copy failed — select text manually';
    nppCopyToast.classList.add('show');

    if (copyToastTimer) clearTimeout(copyToastTimer);
    copyToastTimer = setTimeout(() => {
      if (nppCopyBtn) {
        const s = nppCopyBtn.querySelector('span');
        if (s) s.textContent = 'Copy';
        nppCopyBtn.classList.remove('copied');
      }
      if (nppCopyAllBtn) {
        const sAll = nppCopyAllBtn.querySelector('span');
        if (sAll) sAll.textContent = 'Copy All';
        nppCopyAllBtn.classList.remove('copied');
      }
      nppCopyToast.classList.remove('show');
    }, 1800);
  }

  function formatClipboardText(file) {
    if (/^\s*(<!--|\/\*)/.test(file.code)) {
      return file.code;
    }
    const header = /^\s*</.test(file.code)
      ? `<!-- ${file.name} -->`
      : `/* ${file.name} */`;
    return `${header}\n${file.code}`;
  }

  function formatAllClipboardText(allFiles) {
    const bar = '='.repeat(80);
    return allFiles
      .map((file, idx) => `${bar}\n[${idx + 1}] ${file.name}\n${bar}\n${file.code}`)
      .join('\n\n\n');
  }

  async function writeTextToClipboard(textToCopy) {
    const isFileProtocol = window.location.protocol === 'file:';
    const canUseClipboardApi = !isFileProtocol
      && navigator.clipboard
      && typeof navigator.clipboard.writeText === 'function'
      && window.isSecureContext;

    if (canUseClipboardApi) {
      try {
        await navigator.clipboard.writeText(textToCopy);
        return true;
      } catch (_) {
        return fallbackCopyText(textToCopy);
      }
    }
    let copied = fallbackCopyText(textToCopy);
    if (!copied && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(textToCopy);
        copied = true;
      } catch (_) {
        copied = false;
      }
    }
    return copied;
  }

  async function copyActiveFileCode() {
    const file = getActiveFile();
    if (!file) return;
    const copied = await writeTextToClipboard(formatClipboardText(file));
    showCopyFeedback(nppCopyBtn, 'Copy', `Copied "${file.name}" to clipboard`, copied);
  }

  async function copyAllFilesCode() {
    if (!files.length) return;
    const copied = await writeTextToClipboard(formatAllClipboardText(files));
    showCopyFeedback(nppCopyAllBtn, 'Copy All', `Copied all ${files.length} codes to clipboard`, copied);
  }

  nppCopyBtn.addEventListener('click', copyActiveFileCode);
  if (nppCopyAllBtn) {
    nppCopyAllBtn.addEventListener('click', copyAllFilesCode);
  }
  if (nppToolbarCopyIcon) {
    nppToolbarCopyIcon.addEventListener('click', copyActiveFileCode);
  }

  function openActiveFileOutput() {
    const file = files.find(f => f.id === activeFileId) || files[0];
    if (!file) return;
    saveStorage(sessionStorage, 'lastOutputFileId', file.id);
    const url = `output.html?file=${encodeURIComponent(file.id)}`;
    const win = window.open(url, '_blank');
    if (!win) {
      window.location.href = url;
    }
  }

  nppOutputBtn.addEventListener('click', openActiveFileOutput);

  function updateHideButtonUI() {
    const labelSpan = nppHideBtn.querySelector('span');
    if (labelSpan) labelSpan.textContent = isCodeHidden ? 'Show' : 'Hide';
    nppWindow.setAttribute('data-code-hidden', isCodeHidden ? 'true' : 'false');
    nppHideBtn.classList.toggle('active', isCodeHidden);
    nppHideBtn.setAttribute('aria-pressed', String(isCodeHidden));
    nppHideBtn.setAttribute('aria-label', isCodeHidden ? 'Show code' : 'Hide code');
    nppHideBtn.title = isCodeHidden ? 'Show code (Shortcut: S or Ctrl+S)' : 'Hide code (Shortcut: S or Ctrl+S)';
  }

  function toggleHideCode() {
    isCodeHidden = !isCodeHidden;
    activeLineNumber = 1;
    updateHideButtonUI();
    renderTabs();
    renderEditor();
  }

  nppHideBtn.addEventListener('click', toggleHideCode);
  if (nppToolbarEyeBtn) {
    nppToolbarEyeBtn.addEventListener('click', toggleHideCode);
  }

  // =========================================================
  // 7. SEARCH INPUT & KEYBOARD SHORTCUTS ('C', 'S', 'T', 'Ctrl+C')
  // =========================================================
  searchQuery = nppFileSearch.value || '';
  nppSearchClear.classList.toggle('visible', searchQuery.length > 0);
  nppFileSearch.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    nppSearchClear.classList.toggle('visible', searchQuery.length > 0);
    renderTabs();
  });

  nppFileSearch.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const ordered = getOrderedFiles(searchQuery);
      if (ordered.length > 0 && ordered[0].matched) {
        activeFileId = ordered[0].file.id;
        saveStorage(sessionStorage, 'nppActiveFileId', activeFileId);
        activeLineNumber = 1;
        renderTabs();
        renderEditor();
      }
    }
  });

  nppSearchClear.addEventListener('click', () => {
    searchQuery = '';
    nppFileSearch.value = '';
    nppSearchClear.classList.remove('visible');
    renderTabs();
    nppFileSearch.focus();
  });

  window.addEventListener('keydown', (e) => {
    const activeEl = document.activeElement;
    const tag = activeEl ? activeEl.tagName : '';
    const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || Boolean(activeEl && activeEl.isContentEditable);

    if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && (e.key.toLowerCase() === 's' || e.code === 'KeyS')) {
      e.preventDefault();
      e.stopPropagation();
      if (!e.repeat) {
        toggleHideCode();
      }
      return;
    }

    if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && (e.key.toLowerCase() === 'c' || e.code === 'KeyC')) {
      if (activeEl === nppCodeEditor) {
        if (nppCodeEditor.selectionStart === nppCodeEditor.selectionEnd) {
          e.preventDefault();
          copyAllFilesCode();
        }
        return;
      }
      if (!isTyping) {
        const selectedText = window.getSelection ? window.getSelection().toString() : '';
        if (!selectedText) {
          e.preventDefault();
          copyAllFilesCode();
          return;
        }
      }
    }

    if (!isTyping && !e.ctrlKey && !e.metaKey && !e.altKey && (e.key === 'c' || e.key === 'C')) {
      e.preventDefault();
      copyActiveFileCode();
      return;
    }

    if (!isTyping && !e.ctrlKey && !e.metaKey && !e.altKey && (e.key === 's' || e.key === 'S')) {
      e.preventDefault();
      if (!e.repeat) {
        toggleHideCode();
      }
      return;
    }

    if (!isTyping && !e.ctrlKey && !e.metaKey && !e.altKey && (e.key === 't' || e.key === 'T')) {
      toggleNppTheme();
    }
  }, { capture: true });

  applyNppTheme(nppTheme);
  updateHideButtonUI();
  renderEditor();
})();
