const products = [{
            id: 'prod1',
            name: 'Naruto Hoodie',
            price: '$39.99',
            img: 'shop/n-h1.jpg',
            images: [
                'shop/n-h2.jpg',
                'shop/n-h3.jpg',
                'shop/n-h4.jpg'
            ],
            specs: {
                'Material': 'Cotton 80%, Polyester 20%',
                'Size': 'S, M, L, XL',
                'Color': 'Black / Orange',
                'Brand': 'AnimeWear'
            }
        }, {
            id: 'prod2',
            name: 'Solo Leveling Poster',
            price: '$14.99',
            img: 'shop/s-p2.jpg',
            images: [
                'shop/s-p3.webp',
                'shop/s-p1.webp',
                'shop/s-p4.jpg'
            ],
            specs: {
                'Size': 'A2 (42 x 59 cm) , A4(21 x 29.7 cm)',
                'Paper': 'Glossy 200gsm',
                'Frame': 'Not included',
                'Edition': 'Limited'
            }
        }, {
            id: 'prod3',
            name: 'anime Mug',
            price: '$12.50',
            img: 'shop/am1.webp',
            images: [
                'shop/am3.webp',
                'am2.jpg',
                'am4.jpg'
            ],
            specs: {
                'Capacity': '350 ml',
                'Material': 'Ceramic',
                'Dishwasher': 'Safe',
                'Microwave': 'Safe'
            }
        }, {
            id: 'prod4',
            name: 'manga',
            price: '$5.90',
            img: 'shop/manga1.jpg',
            images: [
                'shop/manga3.webp',
                'shop/manga2.jpg',
                'shop/mnga4.jpg'
            ],
            specs: {
                'Height': '21 cm',
                'Material': 'balki',
                'Scale': 'a5',
                'Manufacturer': 'shonen jump'
            }
        }, {
            id: 'prod5',
            name: 'Madar Uchiha figure',
            price: '$75.90',
            img: 'shop/m-f1.webp',
            images: [
                'shop/m-f2.jpg',
                'shop/m-f3.webp',
                'shop/m-f4.jpg'
            ],
            specs: {
                'Height': '18 cm',
                'Material': 'PVC',
                'Scale': '1/8',
                'Manufacturer': 'GoodSmile'
            }
        }, {
            id: 'prod6',
            name: 'accecories',
            price: '$24.90',
            img: 'shop/acc1.jpg',
            images: [
                'shop/acc2.jpg',
                'shop/acc3.jpg',
                'shop/acc4.jpg'
            ],

            specs: {
                'Material': '100% Cotton',
                'Size': 'M, L, XL',
                'Print': 'Silk-screen',
                'Color': 'White'
            }
        }];
        const grid = document.getElementById('productGrid');

        products.forEach(p => {
            const card = document.createElement('div');
            card.className = 'tem';
            card.dataset.id = p.id;
            card.innerHTML = `
                <img src="${p.img}" alt="${p.name}" loading="lazy">
                <h3>${p.name}</h3>
                <div class="price">${p.price}</div>
                <button class="buy-btn" data-id="${p.id}">🛒 Buy</button>
            `;
            grid.appendChild(card);

            card.addEventListener('click', function(e) {
                if (e.target.classList.contains('buy-btn')) return;

                const product = products.find(pr => pr.id === this.dataset.id);
                if (!product) return;

                let tableRows = '';
                for (const [key, val] of Object.entries(product.specs)) {
                    tableRows += `<tr><td><strong>${key}</strong></td><td>${val}</td></tr>`;
                }

                const imagesHtml = product.images.map(src =>
                    `<img src="${src}" alt="${product.name}" style="width:30%; border-radius:8px; object-fit:cover; aspect-ratio:1/1;">`
                ).join('');

                const win = window.open('', '_blank', 'width=700,height=600,scrollbars=yes');
                if (!win) {
                    alert('Please allow pop-ups.');
                    return;
                }

                win.document.write(`
                    <!DOCTYPE html>
                    <html>
                    <head><title>${product.name}</title></head>
                    <body style="margin:0; padding:30px; background:#f8f9fa; font-family:'Segoe UI',sans-serif; direction:ltr;">
                        <div style="max-width:750px; margin:0 auto; background:white; border-radius:20px; padding:30px; box-shadow:0 8px 30px rgba(0,0,0,0.1);">
                            <h2 style="margin-top:0;">${product.name}</h2>
                            <div style="display:flex; gap:12px; margin:20px 0; flex-wrap:wrap; justify-content:center;">
                                ${imagesHtml}
                            </div>
                            <table style="width:100%; border-collapse:collapse; margin:20px 0; background:#f0f2f5; border-radius:12px; overflow:hidden;">
                                <tbody>
                                    ${tableRows}
                                </tbody>
                            </table>
                            <p style="font-size:1.2rem; font-weight:600; color:#2d3436;">${product.price}</p>
                            <button onclick="window.close()" style="margin-top:15px; background:#0984e3; color:white; border:none; padding:10px 28px; border-radius:30px; cursor:pointer; font-size:1rem;">✕ Close</button>
                        </div>
                    </body>
                    </html>
                `);
                win.document.close();
            });

            card.querySelector('.buy-btn').addEventListener('click', function(e) {
                e.stopPropagation();
                const productId = this.dataset.id;
                const product = products.find(p => p.id === productId);
                if (!product) return;

                addToCart(product.name);
            });
        });

        const cart = {}; // { 'productName': count }

        function addToCart(name) {
            if (cart[name]) {
                cart[name]++;
            } else {
                cart[name] = 1;
            }
            renderCart();
        }

        function renderCart() {
            const list = document.getElementById('cartList');
            const keys = Object.keys(cart);

            if (keys.length === 0) {
                list.innerHTML = `<li class="cart-empty">No items yet</li>`;
                return;
            }

            let html = '';
            keys.forEach(name => {
                const count = cart[name];
                const display = count > 1 ? `${name}  <span class="item-qty">×${count}</span>` :
                    `${name}  <span class="item-qty">×1</span>`;
                html += `<li><span class="item-name">${name}</span> ${count > 1 ? `<span class="item-qty">×${count}</span>` : `<span class="item-qty">×1</span>`}</li>`;
            });
            list.innerHTML = html;
        }

        console.log('🛒 Shop section ready.');
        
        