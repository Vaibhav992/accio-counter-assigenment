const countDisplay = document.getElementById('countDisplay');
const errorMsg = document.getElementById('errorMsg');
const decrementBtn = document.getElementById('decrementBtn');
const incrementBtn = document.getElementById('incrementBtn');
const clearBtn = document.getElementById('clearBtn');

function getCount() {
  return parseInt(countDisplay.textContent, 10);
}

function setCount(value) {
  countDisplay.textContent = value;
  updateClearButton();
  hideError();
}

function updateClearButton() {
  if (getCount() === 0) {
    clearBtn.style.display = 'none';
  } else {
    clearBtn.style.display = 'block';
  }
}

function showError() {
  errorMsg.classList.add('visible');
}

function hideError() {
  errorMsg.classList.remove('visible');
}

decrementBtn.addEventListener('click', function () {
  const count = getCount();
  if (count === 0) {
    showError();
    return;
  }
  setCount(count - 1);
});

incrementBtn.addEventListener('click', function () {
  setCount(getCount() + 1);
});

clearBtn.addEventListener('click', function () {
  setCount(0);
  clearBtn.style.display = 'none';
});

updateClearButton();
