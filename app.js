// 素材設定檔
const ASSETS = {
  character: "主角/WOOD.png",
  backgrounds: [
    { id: "bg-cream", name: "奶油小窩", value: "linear-gradient(135deg, #fff6d6 0%, #ffe8a3 100%)", price: 0 },
    { id: "bg-sky", name: "晴空草地", value: "linear-gradient(180deg, #b3e5fc 0%, #e1f5fe 65%, #c8e6c9 65%, #a5d6a7 100%)", price: 5 },
    { id: "bg-night", name: "星空夜晚", value: "linear-gradient(180deg, #2c3e50 0%, #4ca1af 100%)", price: 5 },
    { id: "bg-pink", name: "草莓派對", value: "linear-gradient(135deg, #ffdde1 0%, #ee9ca7 100%)", price: 5 },
    { id: "bg-snow", name: "冬日雪景", value: "radial-gradient(circle at 20% 20%, #ffffff 2px, transparent 3px), radial-gradient(circle at 75% 35%, #ffffff 3px, transparent 4px), radial-gradient(circle at 45% 65%, #ffffff 2px, transparent 3px), linear-gradient(180deg, #cfe9f7 0%, #eaf6fc 68%, #ffffff 68%, #e3f2fd 100%)", price: 5 },
    { id: "bg-bubble", name: "夢幻泡泡", value: "radial-gradient(circle at 22% 28%, rgba(255,255,255,0.55) 18px, transparent 20px), radial-gradient(circle at 78% 22%, rgba(255,255,255,0.45) 28px, transparent 30px), radial-gradient(circle at 65% 70%, rgba(255,255,255,0.5) 22px, transparent 24px), linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)", price: 5 },
  ],
  accessories: [
    { id: "acc-scarf1", name: "圍巾1", src: "配飾/圍巾1.png", x: 0, y: 0, scale: 80, price: 10 },
    { id: "acc-scarf2", name: "圍巾2", src: "配飾/圍巾2.png", x: 0, y: 0, scale: 80, price: 15 },
    { id: "acc-scarf3", name: "圍巾3", src: "配飾/圍巾3.png", x: 0, y: 0, scale: 80, price: 20 },
    { id: "acc-bag1", name: "包包1", src: "配飾/包包1.png", x: 0, y: 0, scale: 80, price: 10 },
    { id: "acc-bag2", name: "包包2", src: "配飾/包包2.png", x: 0, y: 0, scale: 80, price: 15 },
    { id: "acc-bag3", name: "包包3", src: "配飾/包包3.png", x: 0, y: 0, scale: 80, price: 20 },
    { id: "acc-glass1", name: "墨鏡1", src: "配飾/墨鏡1.png", x: 0, y: 0, scale: 80, price: 10 },
    { id: "acc-glass2", name: "墨鏡2", src: "配飾/墨鏡2.png", x: 0, y: 0, scale: 80, price: 15 },
    { id: "acc-glass3", name: "墨鏡3", src: "配飾/墨鏡3.png", x: 0, y: 0, scale: 80, price: 20 },
    { id: "acc-hat1", name: "帽子1", src: "配飾/帽子1.png", x: 0, y: 0, scale: 80, price: 10 },
    { id: "acc-hat2", name: "帽子2", src: "配飾/帽子2.png", x: 0, y: 0, scale: 80, price: 15 },
    { id: "acc-hat3", name: "帽子3", src: "配飾/帽子3.png", x: 0, y: 0, scale: 80, price: 20 },
    { id: "acc-beanie1", name: "毛帽1", src: "配飾/毛帽1.png", x: 0, y: 0, scale: 80, price: 10 },
    { id: "acc-beanie2", name: "毛帽2", src: "配飾/毛帽2.png", x: 0, y: 0, scale: 80, price: 15 },
    { id: "acc-beanie3", name: "毛帽3", src: "配飾/毛帽3.png", x: 0, y: 0, scale: 80, price: 20 },
    { id: "acc-coat1", name: "羽絨衣1", src: "配飾/羽絨衣1.png", x: 0, y: 0, scale: 80, price: 10 },
    { id: "acc-coat2", name: "羽絨衣2", src: "配飾/羽絨衣2.png", x: 0, y: 0, scale: 80, price: 15 },
    { id: "acc-coat3", name: "羽絨衣3", src: "配飾/羽絨衣3.png", x: 0, y: 0, scale: 80, price: 20 },
    { id: "acc-bow1", name: "蝴蝶結1", src: "配飾/蝴蝶結1.png", x: 0, y: 0, scale: 80, price: 10 },
    { id: "acc-bow2", name: "蝴蝶結2", src: "配飾/蝴蝶結2.png", x: 0, y: 0, scale: 80, price: 15 },
    { id: "acc-bow3", name: "蝴蝶結3", src: "配飾/蝴蝶結3.png", x: 0, y: 0, scale: 80, price: 20 },
  ],
  stickers: [
    { id: "stk-heart", name: "💛 愛心", text: "💛" },
    { id: "stk-music", name: "🎵 音符", text: "🎵" },
    { id: "stk-sparkle", name: "✨ 閃亮", text: "✨" },
    { id: "stk-hi", name: "💬 Hi!", text: "Hi!" },
  ],
};

let uidCounter = 1;

// 目前狀態（支援多件配件 + 多張貼紙）
const state = {
  page: "home", // home | dressup | merge
  dockCat: "accessory", // accessory | bg | sticker
  bgId: ASSETS.backgrounds[0].id,
  items: [],
  selectedUid: null,
  mergeCount: 0,
  coins: 0,
  energy: 50,
  maxEnergy: 50,
  unlockedIds: new Set(["bg-cream"]),
  unlockedAll: false,
  board: Array(15).fill(0), // 0~14 為棋盤格，第 16 格（右下角）為生成元素按鈕
  selectedCell: null,
};

const MERGE_FALLBACK_EMOJIS = ["", "🥚", "🐣", "🐤", "🎀", "🧣", "🕶️", "👒", "🧥"];

function isUnlocked(item) {
  return state.unlockedAll || item.price === 0 || state.unlockedIds.has(item.id);
}

function updateCoinsUI() {
  const dressupCoins = document.getElementById("dressupCoinsText");
  const mergeCoins = document.getElementById("coinsText");
  if (dressupCoins) dressupCoins.textContent = `🪙 ${state.coins}`;
  if (mergeCoins) mergeCoins.textContent = state.coins;
}

let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById("toastMsg");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add("hidden"), 2400);
}

// DOM 元素
const phoneFrame = document.querySelector(".phone-frame");
const pageHome = document.getElementById("pageHome");
const pageDressup = document.getElementById("pageDressup");
const pageMerge = document.getElementById("pageMerge");

const layerBg = document.getElementById("layerBg");
const layerCharacter = document.getElementById("layerCharacter");
const layerItems = document.getElementById("layerItems");
const dockOptions = document.getElementById("dockOptions");

// 頁面切換
function switchPage(target) {
  state.page = target;
  pageHome.classList.toggle("active", target === "home");
  pageDressup.classList.toggle("active", target === "dressup");
  pageMerge.classList.toggle("active", target === "merge");
  phoneFrame.classList.toggle("mode-dressup", target === "dressup");
  renderStage();
}

document.getElementById("btnGoDressup").onclick = () => switchPage("dressup");
document.getElementById("btnGoMerge").onclick = () => switchPage("merge");
document.getElementById("btnBackFromDressup").onclick = () => switchPage("home");
document.getElementById("btnBackFromMerge").onclick = () => switchPage("home");

// 分類頁籤切換
document.querySelectorAll(".dock-tab").forEach((tab) => {
  tab.onclick = () => {
    state.dockCat = tab.dataset.cat;
    document.querySelectorAll(".dock-tab").forEach((t) => t.classList.toggle("active", t === tab));
    renderDockOptions();
  };
});

// 渲染下方浮動選單選項
function renderDockOptions() {
  dockOptions.innerHTML = "";

  if (state.dockCat === "accessory") {
    const clearBtn = document.createElement("button");
    clearBtn.className = "option-btn";
    clearBtn.textContent = "🚫 清空配件";
    clearBtn.onclick = () => {
      state.items = state.items.filter((it) => it.kind !== "accessory");
      renderStage();
      renderDockOptions();
    };
    dockOptions.appendChild(clearBtn);

    ASSETS.accessories.forEach((acc) => {
      const unlocked = isUnlocked(acc);
      const existing = state.items.find((it) => it.kind === "accessory" && it.id === acc.id);
      const btn = document.createElement("button");
      btn.className = `option-btn ${existing ? "active" : ""} ${!unlocked ? "locked" : ""}`;
      btn.textContent = !unlocked ? `🔒 ${acc.name} (${acc.price}🪙)` : existing ? `✓ ${acc.name}` : acc.name;
      btn.onclick = () => {
        if (!unlocked) {
          if (state.coins >= acc.price) {
            state.coins -= acc.price;
            state.unlockedIds.add(acc.id);
            updateCoinsUI();
            showToast(`🎉 花費 ${acc.price} 金幣解鎖「${acc.name}」！`);
          } else {
            showToast(`🪙 金幣不足！需要 ${acc.price} 金幣`);
            return;
          }
        }
        if (existing) {
          state.items = state.items.filter((it) => it.uid !== existing.uid);
        } else {
          const newItem = { uid: uidCounter++, kind: "accessory", id: acc.id, src: acc.src, x: acc.x, y: acc.y, scale: acc.scale };
          state.items.push(newItem);
          state.selectedUid = newItem.uid;
        }
        renderStage();
        renderDockOptions();
      };
      dockOptions.appendChild(btn);
    });
  } else if (state.dockCat === "bg") {
    ASSETS.backgrounds.forEach((bg) => {
      const unlocked = isUnlocked(bg);
      const btn = document.createElement("button");
      btn.className = `option-btn ${state.bgId === bg.id ? "active" : ""} ${!unlocked ? "locked" : ""}`;
      btn.textContent = !unlocked ? `🔒 ${bg.name} (${bg.price}🪙)` : bg.name;
      btn.onclick = () => {
        if (!unlocked) {
          if (state.coins >= bg.price) {
            state.coins -= bg.price;
            state.unlockedIds.add(bg.id);
            updateCoinsUI();
            showToast(`🎉 花費 ${bg.price} 金幣解鎖「${bg.name}」！`);
          } else {
            showToast(`🪙 金幣不足！需要 ${bg.price} 金幣`);
            return;
          }
        }
        state.bgId = bg.id;
        renderStage();
        renderDockOptions();
      };
      dockOptions.appendChild(btn);
    });
  } else if (state.dockCat === "sticker") {
    const clearBtn = document.createElement("button");
    clearBtn.className = "option-btn";
    clearBtn.textContent = "🚫 清空貼紙";
    clearBtn.onclick = () => {
      state.items = state.items.filter((it) => it.kind !== "sticker");
      renderStage();
    };
    dockOptions.appendChild(clearBtn);

    ASSETS.stickers.forEach((stk) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = `＋ ${stk.name}`;
      btn.onclick = () => {
        const offset = (state.items.filter((it) => it.kind === "sticker").length % 4) * 20;
        const newItem = { uid: uidCounter++, kind: "sticker", id: stk.id, text: stk.text, x: 60 - offset, y: -120 + offset, scale: 100 };
        state.items.push(newItem);
        state.selectedUid = newItem.uid;
        renderStage();
      };
      dockOptions.appendChild(btn);
    });
  }
}

// 更新舞台畫面
function renderStage() {
  const bg = ASSETS.backgrounds.find((b) => b.id === state.bgId);
  if (bg) layerBg.style.background = bg.value;

  layerItems.innerHTML = "";
  state.items.forEach((item) => {
    let el;
    if (item.kind === "accessory") {
      el = document.createElement("img");
      el.src = item.src;
      el.alt = item.id;
      el.className = "stage-item";
    } else {
      el = document.createElement("div");
      el.textContent = item.text;
      el.className = "stage-item stage-sticker";
    }

    if (state.page === "dressup" && item.uid === state.selectedUid) {
      el.classList.add("selected");
    }
    el.dataset.uid = item.uid;
    el.style.transform = `translate(${item.x}px, ${item.y}px) scale(${item.scale / 100}) rotate(${item.rotate || 0}deg)`;
    attachPointerHandlers(el, item);
    layerItems.appendChild(el);
  });
}

// 單指長按拖曳 + 雙指張合縮放（支援多物件各自調整）
const activePointers = new Map();
let dragTimer = null;
let isDragging = false;
let activeUid = null;
let startPointer = { x: 0, y: 0 };
let startAdjust = { x: 0, y: 0 };
let initialPinchDist = null;
let initialPinchScale = 100;
let initialPinchAngle = 0;
let initialRotate = 0;

function getPinchDistance() {
  const pts = Array.from(activePointers.values());
  return Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
}

function getPinchAngle() {
  const pts = Array.from(activePointers.values());
  return (Math.atan2(pts[1].y - pts[0].y, pts[1].x - pts[0].x) * 180) / Math.PI;
}

function attachPointerHandlers(el, item) {
  el.addEventListener("pointerdown", (e) => {
    if (state.page !== "dressup") return;
    e.preventDefault();
    state.selectedUid = item.uid;
    activeUid = item.uid;
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    el.setPointerCapture(e.pointerId);

    if (activePointers.size === 1) {
      startPointer = { x: e.clientX, y: e.clientY };
      startAdjust = { x: item.x, y: item.y };
      dragTimer = setTimeout(() => {
        if (activePointers.size === 1 && activeUid === item.uid) {
          isDragging = true;
          el.classList.add("dragging");
        }
      }, 200);
    } else if (activePointers.size === 2) {
      clearTimeout(dragTimer);
      isDragging = false;
      el.classList.add("dragging");
      initialPinchDist = getPinchDistance();
      initialPinchScale = item.scale;
      initialPinchAngle = getPinchAngle();
      initialRotate = item.rotate || 0;
    }
  });

  el.addEventListener("pointermove", (e) => {
    if (!activePointers.has(e.pointerId) || activeUid !== item.uid) return;
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (activePointers.size === 2 && initialPinchDist) {
      const ratio = getPinchDistance() / initialPinchDist;
      item.scale = Math.round(Math.min(500, Math.max(20, initialPinchScale * ratio)));
      item.rotate = Math.round(initialRotate + (getPinchAngle() - initialPinchAngle));
      el.style.transform = `translate(${item.x}px, ${item.y}px) scale(${item.scale / 100}) rotate(${item.rotate}deg)`;
    } else if (activePointers.size === 1 && isDragging) {
      item.x = Math.round(startAdjust.x + (e.clientX - startPointer.x));
      item.y = Math.round(startAdjust.y + (e.clientY - startPointer.y));
      el.style.transform = `translate(${item.x}px, ${item.y}px) scale(${item.scale / 100}) rotate(${item.rotate || 0}deg)`;
    }
  });

  const stop = (e) => {
    activePointers.delete(e.pointerId);
    clearTimeout(dragTimer);
    if (activePointers.size < 2) initialPinchDist = null;
    if (activePointers.size === 0) {
      isDragging = false;
      activeUid = null;
      el.classList.remove("dragging");
      renderStage();
    }
  };

  el.addEventListener("pointerup", stop);
  el.addEventListener("pointercancel", stop);
}

// 電腦版輔助縮放、旋轉與重設（針對目前選中的配件或貼紙）
document.getElementById("btnRotateLeft").onclick = () => {
  const item = state.items.find((it) => it.uid === state.selectedUid);
  if (!item) return;
  item.rotate = (item.rotate || 0) - 15;
  renderStage();
};

document.getElementById("btnRotateRight").onclick = () => {
  const item = state.items.find((it) => it.uid === state.selectedUid);
  if (!item) return;
  item.rotate = (item.rotate || 0) + 15;
  renderStage();
};

document.getElementById("btnSizeUp").onclick = () => {
  const item = state.items.find((it) => it.uid === state.selectedUid);
  if (!item) return;
  item.scale = Math.min(500, item.scale + 15);
  renderStage();
};

document.getElementById("btnSizeDown").onclick = () => {
  const item = state.items.find((it) => it.uid === state.selectedUid);
  if (!item) return;
  item.scale = Math.max(20, item.scale - 15);
  renderStage();
};

document.getElementById("btnResetAdjust").onclick = () => {
  const item = state.items.find((it) => it.uid === state.selectedUid);
  if (!item) return;
  item.x = 0;
  item.y = 0;
  item.scale = item.kind === "sticker" ? 100 : 80;
  item.rotate = 0;
  renderStage();
};

// 燈泡提示切換
document.getElementById("btnToggleHint").onclick = () => {
  document.getElementById("hintPopover").classList.toggle("hidden");
};

// 下方選單收合 / 展開
const floatingDock = document.getElementById("floatingDock");
const btnToggleDock = document.getElementById("btnToggleDock");
btnToggleDock.onclick = () => {
  const collapsed = floatingDock.classList.toggle("collapsed");
  btnToggleDock.textContent = collapsed ? "▲" : "▼";
};

// 合成小遊戲邏輯
const mergeBoard = document.getElementById("mergeBoard");
const energyText = document.getElementById("energyText");
const mergeCountText = document.getElementById("mergeCountText");
const mergeGoalText = document.getElementById("mergeGoalText");

document.getElementById("btnToggleMergeHint").onclick = () => {
  document.getElementById("mergeHintPopover").classList.toggle("hidden");
};

// 每 2 秒恢復 1 點體力，直到 50
setInterval(() => {
  if (state.energy < state.maxEnergy) {
    state.energy += 1;
    energyText.textContent = `${state.energy}/${state.maxEnergy}`;
  }
}, 2000);

function renderMergeGame() {
  energyText.textContent = `${state.energy}/${state.maxEnergy}`;
  mergeCountText.textContent = state.mergeCount;
  updateCoinsUI();

  const rem = 5 - (state.mergeCount % 5);
  mergeGoalText.textContent = `再合成 ${rem} 次即可獲得 10 金幣！`;

  mergeBoard.innerHTML = "";
  state.board.forEach((lv, idx) => {
    const cell = document.createElement("div");
    cell.className = `merge-cell ${lv > 0 ? "has-item" : ""} ${state.selectedCell === idx ? "selected" : ""}`;
    cell.dataset.idx = idx;
    if (lv > 0) {
      const img = document.createElement("img");
      img.src = `合成元素/合${lv}.png`;
      img.alt = `合${lv}`;
      img.onerror = () => {
        img.remove();
        const span = document.createElement("span");
        span.className = "merge-emoji";
        span.textContent = MERGE_FALLBACK_EMOJIS[lv] || "⭐";
        cell.prepend(span);
      };
      cell.appendChild(img);

      const badge = document.createElement("span");
      badge.className = "merge-lv";
      badge.textContent = `Lv.${lv}`;
      cell.appendChild(badge);

      attachMergeDrag(cell, idx, lv);
    }

    cell.onclick = () => handleCellClick(idx);
    mergeBoard.appendChild(cell);
  });

  // 第 16 格（右下角）：生成元素按鈕（使用 合成元素/合9.png）
  const spawnCell = document.createElement("div");
  spawnCell.className = "merge-cell spawn-cell";
  spawnCell.title = "點擊生成元素";
  const spawnImg = document.createElement("img");
  spawnImg.src = "合成元素/合9.png";
  spawnImg.alt = "生成元素";
  spawnImg.onerror = () => {
    spawnImg.remove();
    const span = document.createElement("span");
    span.className = "merge-emoji";
    span.textContent = "✨";
    spawnCell.prepend(span);
  };
  spawnCell.appendChild(spawnImg);
  spawnCell.onclick = spawnElement;
  mergeBoard.appendChild(spawnCell);
}

// 拖曳合成（支援手機觸控與滑鼠）
function attachMergeDrag(cell, fromIdx, lv) {
  cell.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    try { cell.setPointerCapture(e.pointerId); } catch {}
    const startX = e.clientX;
    const startY = e.clientY;
    let dragging = false;
    let ghost = null;
    let lastOverCell = null;

    const onMove = (ev) => {
      if (!dragging && Math.hypot(ev.clientX - startX, ev.clientY - startY) > 8) {
        dragging = true;
        cell.classList.add("dragging-source");
        ghost = document.createElement("div");
        ghost.className = "merge-drag-ghost";
        ghost.innerHTML = cell.querySelector("img")
          ? `<img src="合成元素/合${lv}.png" alt="合${lv}" />`
          : `<span class="merge-emoji">${MERGE_FALLBACK_EMOJIS[lv] || "⭐"}</span>`;
        document.body.appendChild(ghost);
      }
      if (!dragging) return;
      ghost.style.left = `${ev.clientX}px`;
      ghost.style.top = `${ev.clientY}px`;

      const targetEl = document.elementFromPoint(ev.clientX, ev.clientY)?.closest(".merge-cell[data-idx]");
      if (lastOverCell && lastOverCell !== targetEl) lastOverCell.classList.remove("drag-over");
      if (targetEl && Number(targetEl.dataset.idx) !== fromIdx) {
        targetEl.classList.add("drag-over");
        lastOverCell = targetEl;
      } else {
        lastOverCell = null;
      }
    };

    const onUp = (ev) => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      cell.classList.remove("dragging-source");
      if (lastOverCell) lastOverCell.classList.remove("drag-over");
      if (ghost) ghost.remove();

      if (dragging) {
        const targetEl = document.elementFromPoint(ev.clientX, ev.clientY)?.closest(".merge-cell[data-idx]");
        if (targetEl) {
          const toIdx = Number(targetEl.dataset.idx);
          if (toIdx !== fromIdx) {
            state.selectedCell = fromIdx;
            handleCellClick(toIdx);
          }
        }
      }
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  });
}

function handleCellClick(idx) {
  const lv = state.board[idx];
  if (state.selectedCell === null) {
    if (lv > 0) {
      state.selectedCell = idx;
      renderMergeGame();
    }
    return;
  }

  if (state.selectedCell === idx) {
    state.selectedCell = null;
    renderMergeGame();
    return;
  }

  const fromLv = state.board[state.selectedCell];
  if (lv === fromLv && fromLv < 8) {
    // 合成成功！
    state.board[idx] = fromLv + 1;
    state.board[state.selectedCell] = 0;
    state.selectedCell = null;
    state.mergeCount += 1;
    if (state.mergeCount % 5 === 0) {
      state.coins += 10;
      showToast("🪙 達成 5 次合成！獲得 10 金幣！");
    }
    renderMergeGame();
    renderDockOptions();
  } else if (lv === 0) {
    // 移動到空格
    state.board[idx] = fromLv;
    state.board[state.selectedCell] = 0;
    state.selectedCell = null;
    renderMergeGame();
  } else {
    // 改選另一格
    state.selectedCell = idx;
    renderMergeGame();
  }
}

function spawnElement() {
  if (state.energy < 2) {
    showToast("⚡ 體力不足（需要 2 點），請稍候恢復！");
    return;
  }
  const emptyIndices = state.board.map((v, i) => (v === 0 ? i : -1)).filter((i) => i !== -1);
  if (emptyIndices.length === 0) {
    showToast("棋盤滿囉！先合成兩個相同元素吧");
    return;
  }
  state.energy -= 2;
  const pick = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
  state.board[pick] = 1;
  renderMergeGame();
}

// 啟動
renderMergeGame();
renderDockOptions();
renderStage();
