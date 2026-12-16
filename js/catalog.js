/* =========================================================
   catalog.js — Pizarra del día, armador de pedidos y guía
   Fotos reales por producto (config `photo`) con ilustraciones SVG de respaldo.
   ========================================================= */
(function () {
    'use strict';
    var SC = window.SC, cfg = SC.cfg, esc = SC.esc;
    var N = '#0c2a43';
    var st = 'stroke="' + N + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';

    var ART = {
        fish: function (c) {
            return '<path d="M30 62c22-26 66-34 104-12l26-20-6 32 6 32-26-20c-38 22-82 14-104-12z" fill="' + c + '" ' + st + '/>' +
                '<path d="M86 40c6 6 8 26 0 44" fill="none" ' + st + ' opacity=".6"/>' +
                '<path d="M74 50c10-12 30-14 44-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>' +
                '<path d="M96 44l14-14 10 16" fill="' + c + '" ' + st + '/>' +
                '<circle cx="50" cy="58" r="5" fill="#fff" ' + st + '/><circle cx="51" cy="58" r="2" fill="' + N + '"/>' +
                '<path d="M36 68c4 2 8 2 12 0" fill="none" ' + st + '/>';
        },
        flat: function (c) {
            return '<ellipse cx="90" cy="62" rx="58" ry="36" fill="' + c + '" ' + st + '/>' +
                '<path d="M146 62l22-18v36z" fill="' + c + '" ' + st + '/>' +
                '<path d="M40 62c16-8 84-8 104 0" fill="none" ' + st + ' opacity=".35"/>' +
                '<circle cx="58" cy="48" r="4.5" fill="#fff" ' + st + '/><circle cx="70" cy="44" r="4.5" fill="#fff" ' + st + '/>' +
                '<g fill="' + N + '" opacity=".25"><circle cx="96" cy="70" r="3"/><circle cx="112" cy="56" r="3"/><circle cx="84" cy="82" r="2.5"/><circle cx="122" cy="76" r="2.5"/></g>';
        },
        filet: function (c) {
            return '<path d="M30 74c10-26 40-40 74-40 30 0 50 12 56 28 4 12-4 26-24 30-34 8-70 6-96-2-8-2-12-8-10-16z" fill="' + c + '" ' + st + '/>' +
                '<path d="M58 50c-4 10-4 26 2 40M82 42c-6 12-6 34 2 52M108 40c-6 14-6 36 2 54M132 46c-4 12-4 30 2 44" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>';
        },
        shrimp: function (c) {
            return '<path d="M128 34c-34-8-74 6-84 34-6 18 6 34 24 34 14 0 20-10 16-18" fill="none" stroke="' + c + '" stroke-width="22" stroke-linecap="round"/>' +
                '<path d="M128 34c-34-8-74 6-84 34-6 18 6 34 24 34 14 0 20-10 16-18" fill="none" ' + st + ' stroke-dasharray="2 14" stroke-width="3"/>' +
                '<path d="M84 84l-10 14 16-2z" fill="' + c + '" ' + st + '/>' +
                '<circle cx="126" cy="30" r="3.5" fill="' + N + '"/>' +
                '<path d="M134 30c14-6 26-4 36 4M132 36c14 0 26 4 34 12" fill="none" ' + st + '/>' +
                '<path d="M70 64l-8 16M86 52l-6 16M102 44l-4 16" ' + st + ' opacity=".5"/>';
        },
        mussel: function (c) {
            return '<path d="M52 92c-8-30 10-62 40-66 22-4 34 12 30 34-4 24-30 44-56 42-6 0-12-4-14-10z" fill="' + c + '" ' + st + '/>' +
                '<path d="M60 86c4-20 18-40 40-48M68 90c8-16 22-30 42-34" fill="none" stroke="#fff" stroke-width="2.5" opacity=".35"/>' +
                '<path d="M112 98c-4-24 10-48 34-52 18-2 26 10 22 26-4 18-24 32-44 32-6 0-10-2-12-6z" fill="' + c + '" ' + st + ' opacity=".85"/>' +
                '<path d="M118 92c4-14 14-28 30-34" fill="none" stroke="#fff" stroke-width="2.5" opacity=".35"/>';
        },
        squid: function (c) {
            return '<path d="M40 60c0-14 20-24 50-24h40l24-12v72l-24-12H90c-30 0-50-10-50-24z" fill="' + c + '" ' + st + '/>' +
                '<path d="M40 56c-10-2-18 0-24-6M40 62c-12 2-20 8-26 4M42 66c-8 6-14 14-22 14" fill="none" ' + st + '/>' +
                '<circle cx="58" cy="54" r="4" fill="#fff" ' + st + '/>' +
                '<g fill="' + N + '" opacity=".22"><circle cx="90" cy="50" r="3"/><circle cx="110" cy="64" r="3"/><circle cx="124" cy="48" r="2.5"/></g>';
        },
        mix: function (c) {
            return '<g transform="translate(-14 6) scale(.8)">' + ART.shrimp(c) + '</g><g transform="translate(70 30) scale(.55)">' + ART.mussel('#2f3b52') + '</g><g transform="translate(40 50) scale(.5)">' + ART.squid('#f1d6c6') + '</g>';
        }
    };
    function art(name, color) {
        return '<svg viewBox="0 0 180 124" class="art" aria-hidden="true">' + (ART[name] || ART.fish)(color || '#b8c6cf') + '</svg>';
    }
    document.querySelectorAll('[data-art]').forEach(function (el) {
        el.innerHTML = art(el.getAttribute('data-art'), el.getAttribute('data-color'));
    });

    var STATUS = { ok: 'Hay', low: 'Pocos', out: 'Agotado' };
    var items = cfg.catch || [];

    /* ---------- Fecha de hoy ---------- */
    var today = document.querySelector('[data-today]');
    if (today) {
        try {
            today.textContent = new Intl.DateTimeFormat('es-PE', { timeZone: 'America/Lima', weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
        } catch (e) { today.textContent = new Date().toLocaleDateString('es-PE'); }
    }

    /* ---------- Pizarra ---------- */
    var piz = document.querySelector('[data-pizarra]');
    if (piz) {
        piz.innerHTML = items.map(function (it) {
            return '<li class="' + (it.status === 'out' ? 'is-out' : '') + '">' +
                '<span class="chalk-name">' + esc(it.name) + '</span>' +
                '<span class="chalk-dots" aria-hidden="true"></span>' +
                '<span class="chalk-price">' + SC.money(it.price) + '<small>/' + esc(it.unit) + '</small></span>' +
                '<span class="pill ' + esc(it.status) + '">' + STATUS[it.status] + '</span>' +
            '</li>';
        }).join('');
    }

    /* ---------- Armador de pedidos ---------- */
    var pick = document.querySelector('[data-pick]');
    var cartList = document.querySelector('[data-cart]');
    var cartEmpty = document.querySelector('[data-cart-empty]');
    var cartTotal = document.querySelector('[data-cart-total]');
    var sendBtn = document.querySelector('[data-cart-send]');
    var refInput = document.querySelector('[data-cart-ref]');
    var cart = [];

    var step = function (it) { return it.unit === 'kg' ? 0.5 : 1; };
    var fmtQty = function (q, unit) {
        var n = (q % 1 === 0) ? String(q) : String(q).replace('.', ',');
        if (unit === 'kg') return n + ' kg';
        return n + ' ' + (q === 1 ? unit : unit + 's');
    };

    if (pick) {
        pick.innerHTML = items.map(function (it, i) {
            var out = it.status === 'out';
            return '<article class="pick-card reveal' + (out ? ' is-out' : '') + '" data-i="' + i + '">' +
                '<div class="pick-media' + (it.photo ? ' has-photo' : '') + '">' + (it.photo ? '<img class="pick-photo" src="' + esc(it.photo) + '" alt="' + esc(it.name) + '" loading="lazy" width="800" height="500">' : art(it.icon, it.color)) + (out ? '<span class="pick-out">Agotado hoy</span>' : '') + '</div>' +
                '<div class="pick-body">' +
                    '<div class="pick-top"><h3>' + esc(it.name) + '</h3><strong>' + SC.money(it.price) + '<small>/' + esc(it.unit) + '</small></strong></div>' +
                    '<div class="preps" role="group" aria-label="Cómo lo quieres">' + (it.preps || []).map(function (p, j) {
                        return '<button type="button" class="prep" aria-pressed="' + (j === 0) + '"' + (out ? ' disabled' : '') + '>' + esc(p) + '</button>';
                    }).join('') + '</div>' +
                    '<div class="pick-actions">' +
                        '<div class="qty" aria-label="Cantidad">' +
                            '<button type="button" class="qty-btn" data-d="-1" aria-label="Menos"' + (out ? ' disabled' : '') + '>−</button>' +
                            '<output class="qty-val" data-q="' + step(it) + '">' + fmtQty(step(it), it.unit) + '</output>' +
                            '<button type="button" class="qty-btn" data-d="1" aria-label="Más"' + (out ? ' disabled' : '') + '>+</button>' +
                        '</div>' +
                        '<button type="button" class="btn btn-navy add"' + (out ? ' disabled' : '') + '>Agregar</button>' +
                    '</div>' +
                '</div>' +
            '</article>';
        }).join('');

        pick.addEventListener('click', function (e) {
            var card = e.target.closest('.pick-card');
            if (!card) return;
            var it = items[+card.getAttribute('data-i')];
            var prep = e.target.closest('.prep');
            if (prep) {
                card.querySelectorAll('.prep').forEach(function (b) { b.setAttribute('aria-pressed', String(b === prep)); });
                return;
            }
            var q = card.querySelector('.qty-val');
            var qb = e.target.closest('.qty-btn');
            if (qb) {
                var s = step(it);
                var v = Math.max(s, Math.min(20, +q.getAttribute('data-q') + s * +qb.getAttribute('data-d')));
                q.setAttribute('data-q', v);
                q.textContent = fmtQty(v, it.unit);
                return;
            }
            if (e.target.closest('.add')) {
                var pr = card.querySelector('.prep[aria-pressed="true"]');
                var qty = +q.getAttribute('data-q');
                var key = it.name + '|' + (pr ? pr.textContent : '');
                var found = cart.filter(function (c) { return c.key === key; })[0];
                if (found) found.qty += qty;
                else cart.push({ key: key, name: it.name, prep: pr ? pr.textContent : '', qty: qty, unit: it.unit, price: it.price });
                renderCart();
                var btn = e.target.closest('.add');
                btn.textContent = '✓ Agregado';
                btn.classList.add('is-done');
                setTimeout(function () { btn.textContent = 'Agregar'; btn.classList.remove('is-done'); }, 1200);
            }
        });
    }

    function renderCart() {
        var total = 0;
        cartList.innerHTML = cart.map(function (c, i) {
            var sub = c.qty * c.price;
            total += sub;
            return '<li><div><strong>' + esc(c.name) + '</strong><small>' + fmtQty(c.qty, c.unit) + (c.prep ? ' · ' + esc(c.prep) : '') + '</small></div>' +
                '<span>' + SC.money(sub) + '</span>' +
                '<button type="button" class="rm" data-rm="' + i + '" aria-label="Quitar ' + esc(c.name) + '">×</button></li>';
        }).join('');
        cartEmpty.hidden = cart.length > 0;
        cartTotal.textContent = SC.money(total);
        sendBtn.disabled = cart.length === 0;
    }
    if (cartList) {
        cartList.addEventListener('click', function (e) {
            var b = e.target.closest('[data-rm]');
            if (!b) return;
            cart.splice(+b.getAttribute('data-rm'), 1);
            renderCart();
        });
        sendBtn.addEventListener('click', function () {
            if (!cart.length) return;
            var total = 0;
            var lines = [cfg.messages.order || 'Hola, quiero hacer este pedido:'];
            cart.forEach(function (c) {
                total += c.qty * c.price;
                lines.push('• ' + fmtQty(c.qty, c.unit) + ' de ' + c.name + (c.prep ? ' (' + c.prep + ')' : '') + ' — ' + SC.money(c.qty * c.price));
            });
            lines.push('Total aprox.: ' + SC.money(total));
            var ent = document.querySelector('input[name="entrega"]:checked');
            if (ent) lines.push('Entrega: ' + ent.value);
            if (refInput && refInput.value.trim()) lines.push('Dirección/referencia: ' + refInput.value.trim());
            window.open(SC.waUrl(lines.join('\n')), '_blank', 'noopener');
        });
        renderCart();
    }

    /* ---------- Guía ---------- */
    var guide = document.querySelector('[data-guide]');
    if (guide) {
        var dishIcons = ['🍋', '🍲', '🍳', '🔥'];
        guide.innerHTML = (cfg.guide || []).map(function (g, i) {
            return '<article class="guide-card reveal' + (g.photo ? ' has-photo' : '') + '">' +
                (g.photo ? '<div class="guide-photo"><img src="' + esc(g.photo) + '" alt="' + esc(g.dish) + '" loading="lazy" width="640" height="420"><span class="guide-ico" aria-hidden="true">' + (dishIcons[i] || '🐟') + '</span></div>' : '<span class="guide-ico" aria-hidden="true">' + (dishIcons[i] || '🐟') + '</span>') +
                '<h3>' + esc(g.dish) + '</h3>' +
                '<p>' + esc(g.tip) + '</p>' +
                '<p class="guide-fish"><span>Usa:</span> ' + esc(g.fish) + '</p>' +
            '</article>';
        }).join('');
    }
})();
