const consentCheckbox = document.getElementById("consentCheckbox");
const nextBtn = document.getElementById("nextBtn");

// すでに同意している場合は、スタート画面へ戻る
if (localStorage.getItem("consentAgreed") === "true") {
    window.location.href = "../morita/start.html";
}

// チェック状態に応じてボタンを有効化
consentCheckbox.addEventListener("change", () => {
    nextBtn.disabled = !consentCheckbox.checked;
});

// 次へボタン
nextBtn.addEventListener("click", () => {

    localStorage.setItem("consentAgreed", "true");

    // 新規登録画面へ
    window.location.href = "../yamamoto/register.html";
});
