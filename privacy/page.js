// some phones blink a film out as it starts or loops: keep its first picture behind it
$$('video[poster]').forEach(v=>v.style.background=`url("${v.getAttribute('poster')}") ${getComputedStyle(v).objectPosition}/cover no-repeat`);
