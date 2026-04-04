"use client";

import Image from "next/image";
import Link from "next/link";
import {useState} from "react";
import SearchBox from "@/components/search-box.jsx";

export default function NavContainer() {
	const [isMenuOpen, setMenuOpen] = useState(false);

	function handleMenuButtonClick() {
		setMenuOpen(!isMenuOpen);
	}

	return (
		<nav>
			<div id="nav-top">
				<div id="nav-menu-button-container">
					<Image
						src="/menu-button.svg"
						width="32"
						height="32"
						alt="Menu button"
						onClick={handleMenuButtonClick}
					/>
				</div>
				<div id="nav-top-content">
					<Link href="/">Concept Manager</Link>
				</div>
			</div>

			<div id="nav-menu" className={isMenuOpen ? "open" : ""}>
				<ul>
					<li>
						<Link href="/">Concepts</Link>
					</li>
					<li>
						<Link href="/authors">Authors</Link>
					</li>
					<li>
						<Link href="/items">Items</Link>
					</li>
					<li>&nbsp;</li>
					<li>
						<Link href="/random">Random Concept</Link>
					</li>
					<li>&nbsp;</li>
					<li>
						<SearchBox />
					</li>
				</ul>
			</div>
		</nav>
	);
}
