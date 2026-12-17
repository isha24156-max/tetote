const consentCheckbox = document.getElementById("consentCheckbox");
const nextBtn = document.getElementById("nextBtn");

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
