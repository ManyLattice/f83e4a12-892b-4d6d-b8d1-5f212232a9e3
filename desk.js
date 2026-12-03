// На широком экране приглашение открывается в «Развороте»; высота отсекает телефон боком
if (self === top && matchMedia('(min-width: 701px) and (min-height: 500px)').matches) {
  location.replace('../view.html?p=' + document.currentScript.dataset.p);
}
