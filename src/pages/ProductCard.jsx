							import React, { useEffect, useRef, useState } from "react";
import "./ProductCard.css";

const SAMPLE_PRODUCTS = [
{
		id: 1,
		title: "Gradient Graphic T-shirt",
		price: 145,
		img: "/imgs/Frame 32.png",
	},
	{ id: 2, title: "Polo with Tipping Details", price: 180, img: "/imgs/Frame 34.png" },
	{ id: 3, title: "Black Striped T-shirt", price: 120, img: "/imgs/Frame 33.png" },
	{ id: 4, title: "Skinny Fit Jeans", price: 240, img: "/imgs/Frame 32 (1).png" },
	{ id: 5, title: "Checkered Shirt", price: 180, img: "/imgs/Frame 33 (1).png" },
	{ id: 6, title: "Sleeve Striped T-shirt", price: 130, img: "/imgs/Frame 38.png" },
	{ id: 7, title: "Vertical Striped Shirt", price: 212, img: "/imgs/Frame 34 (1).png" },
	{ id: 8, title: "Courage Graphic T-shirt", price: 145, img: "/imgs/Frame 38 (1).png" },
	{ id: 9, title: "Loose Fit Bermuda Shorts", price: 80, img: "/imgs/Group.png" },
];

export default function ProductCard() {
	const [showAll, setShowAll] = useState(false);
	const visible = showAll ? SAMPLE_PRODUCTS : SAMPLE_PRODUCTS.slice(0, 6);
	const topRef = useRef(null);

	const colors = [
		"#27ae60",
		"#e74c3c",
		"#f1c40f",
		"#3498db",
		"#9b59b6",
		"#000000",
		"#ffffff",
	];
	const [selectedColor, setSelectedColor] = useState(null);

	const toggleColor = (c) => setSelectedColor((prev) => (prev === c ? null : c));

	useEffect(() => {
		if (showAll && topRef.current) {
			topRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
		}
	}, [showAll]);

	if (!showAll) {
		return (
			<div className="mahsulot_sahifa kompakt" ref={topRef}>
				<h2 className="bolim_sarlavha">Casual</h2>

				<div className="mahsulot_grid kompakt_grid">
					{visible.map((p) => (
						<div key={p.id} className="mahsulot_karta">
							<div className="mahsulot_rasm_wrap">
								<img src={p.img} alt={p.title} />
							</div>
							<div className="mahsulot_info">
								<h4>{p.title}</h4>
								<div className="narx">${p.price}</div>
							</div>
						</div>
					))}
				</div>

				<div className="hammasini_korish_wrap">
					<button
						className="hammasini_korish_btn"
						onClick={() => setShowAll(true)}
						type="button"
					>
						Hammasini ko'rish
					</button>
				</div>
			</div>
		);
	}

	return (
		<div className="mahsulot_sahifa" ref={topRef}>
			<div className="mahsulot_ichki">
				<aside className="filtrlar">
					<h3 className="filtr_sarlavha">Filters</h3>

					<div className="filtr_guruh">
						<div className="filtr_nomi">Categories</div>
						<ul className="kategoriya_royxat">
							<li>T-shirts</li>
							<li>Shorts</li>
							<li>Shirts</li>
							<li>Hoodie</li>
							<li>Jeans</li>
						</ul>
					</div>

					<div className="filtr_guruh">
						<div className="filtr_nomi">Price</div>
						<div className="narx_oraliq">$50 — $200</div>
					</div>

					<div className="filtr_guruh">
						<div className="filtr_nomi">Colors</div>
						<div className="ranglar" role="list">
							{colors.map((c) => (
								<button
									key={c}
									type="button"
									aria-label={`color-${c}`}
									aria-pressed={selectedColor === c}
									onClick={() => toggleColor(c)}
									className={`rang_dona ${selectedColor === c ? "selected" : ""}`}
									style={{ background: c }}
								/>
							))}
						</div>
					</div>

					<div className="filtr_guruh">
						<div className="filtr_nomi">Size</div>
						<div className="olchamlar">
							<button className="olcham" type="button">S</button>
							<button className="olcham" type="button">M</button>
							<button className="olcham" type="button">L</button>
							<button className="olcham" type="button">XL</button>
						</div>
					</div>

					<div className="filtr_guruh">
						<div className="filtr_nomi">Dress Style</div>
						<ul className="kategoriya_royxat">
							<li>Casual</li>
							<li>Formal</li>
							<li>Party</li>
							<li>Gym</li>
						</ul>
					</div>

					<button className="filtrlarni_qollash" type="button">Apply Filter</button>
				</aside>

				<section className="mahsulot_zona">
					<div className="mahsulot_sarlavha_wrap">
						<h1 className="bolim_sarlavha">Casual</h1>
						<div className="mahsulot_panel">
							<div className="korsatilyapti">Showing {visible.length} of {SAMPLE_PRODUCTS.length} Products</div>
							<button className="hammasini_korish_btn" onClick={() => setShowAll(false)} type="button">Kamroq</button>
						</div>
					</div>

					<div className="mahsulot_grid">
						{visible.map((p) => (
							<div key={p.id} className="mahsulot_karta">
								<div className="mahsulot_rasm_wrap">
									<img src={p.img} alt={p.title} />
								</div>
								<div className="mahsulot_info">
									<h4>{p.title}</h4>
									<div className="narx">${p.price}</div>
								</div>
							</div>
						))}
					</div>
				</section>
			</div>
		</div>
	);
}

