const $card = $('#card');
const $img = $('#mainImg');
const $lens = $('#lens');

let naturalW = 0, naturalH = 0;
const src = $img.attr('src');
const pre = new Image();
pre.onload = function() {
	naturalW = pre.width;
	naturalH = pre.height;
	$lens.css({
		'background-image': `url('${src}')`,
		'background-size': naturalW + 'px ' + naturalH + 'px'
	});
};
pre.src = src;

gsap.to($img[0], {
	clipPath: "circle(150% at 50% 50%)",
	webkitClipPath: "circle(150% at 50% 50%)",
	scale: 1,
	filter: "brightness(1)",
	duration: 2.6,
	delay: 0.45,
	ease: "expo.inOut"
});

$card.on('mousemove touchmove', function(e) {
	if (!naturalW || !naturalH) return;
	const ev = e.type.startsWith('touch') ? e.originalEvent.touches[0] : e;
	const offset = $card.offset();
	const mx = ev.pageX - offset.left;
	const my = ev.pageY - offset.top;
	const dispW = $img.width();
	const dispH = $img.height();
	if (mx > 0 && my > 0 && mx < dispW && my < dispH) {
		const lensW = $lens.outerWidth();
		const lensH = $lens.outerHeight();
		const left = mx - lensW / 2;
		const top = my - lensH / 2;
		const bgX = Math.round((mx / dispW) * naturalW - lensW / 2) * -1;
		const bgY = Math.round((my / dispH) * naturalH - lensH / 2) * -1;
		$lens.css({
			left: left + 'px',
			top: top + 'px',
			backgroundPosition: bgX + 'px ' + bgY + 'px'
		});
	}
});

$card.on('mouseleave touchend touchcancel', function() {});
