import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-yuA7edHU.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var projects = [
	{
		src: "/photos/hero.jpg",
		tag: "Full renovation",
		title: "Contemporary master suite",
		text: "Walk-in shower, freestanding bath, warm wood vanity and soft stone tones."
	},
	{
		src: "/photos/ensuite.jpg",
		tag: "En-suite",
		title: "Moody en-suite retreat",
		text: "Deep green tiles, dark fixtures and a frameless glass shower enclosure."
	},
	{
		src: "/photos/family.jpg",
		tag: "Family bathroom",
		title: "Light and practical family bath",
		text: "Clean lines, durable finishes and clever storage for a busy household."
	},
	{
		src: "/photos/cloakroom.jpg",
		tag: "Cloakroom",
		title: "Character cloakroom",
		text: "Small space, big personality — patterned floor, classic fittings, rich colour."
	},
	{
		src: "/photos/wetroom.jpg",
		tag: "Wet room",
		title: "Accessible wet room",
		text: "Level-access design with non-slip surfaces and elegant, practical detailing."
	},
	{
		src: "/photos/spa.jpg",
		tag: "Full renovation",
		title: "Minimalist spa bathroom",
		text: "Monochrome palette, large-format tiles and a calm, hotel-like atmosphere."
	}
];
var steps = [
	["Consultation", "We meet, discuss how you use the room, and explore ideas against your budget."],
	["Survey & design", "Precise measurements, then detailed plans, materials and a clear proposal."],
	["Refinement", "You review the design, adjust finishes, and we lock the timeline."],
	["Installation", "Our team works carefully, keeps the site tidy, and stays in touch."],
	["Handover", "A final walk-through, care guidance, and a bathroom you are happy to live with."]
];
function Home() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [sent, setSent] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-[#faf9f7] text-[#1c1c1c]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "fixed inset-x-0 top-0 z-50 h-[72px] border-b border-[#e5e2dc] bg-[#faf9f7]/92 backdrop-blur-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex h-full max-w-[1120px] items-center justify-between px-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "#top",
							className: "font-['Cormorant_Garamond'] text-[1.45rem] font-semibold tracking-tight",
							children: ["Haven", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-normal text-black/60",
								children: "Bathrooms"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							className: "hidden items-center gap-8 text-sm text-[#5c5c5c] md:flex",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#services",
									className: "hover:text-black",
									children: "Services"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#process",
									className: "hover:text-black",
									children: "Process"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#portfolio",
									className: "hover:text-black",
									children: "Portfolio"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#about",
									className: "hover:text-black",
									children: "About"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#contact",
									className: "rounded-md bg-[#2c3e50] px-4 py-2.5 text-white hover:bg-[#3d5266]",
									children: "Book consultation"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "flex flex-col gap-1.5 md:hidden",
							"aria-label": "Open menu",
							onClick: () => setOpen((v) => !v),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block h-0.5 w-5 bg-black" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block h-0.5 w-5 bg-black" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block h-0.5 w-5 bg-black" })
							]
						})
					]
				}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "flex flex-col gap-4 border-b border-[#e5e2dc] bg-[#faf9f7] px-6 py-5 text-sm md:hidden",
					children: [
						["#services", "Services"],
						["#process", "Process"],
						["#portfolio", "Portfolio"],
						["#about", "About"],
						["#contact", "Book consultation"]
					].map(([href, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href,
						onClick: () => setOpen(false),
						children: label
					}, href))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "top",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "relative flex min-h-[92vh] items-center bg-[#1a2332] text-white",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/photos/hero.jpg",
								alt: "Freestanding bath in a contemporary bathroom",
								className: "absolute inset-0 h-full w-full object-cover opacity-55"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-[#1a2332]/90 via-[#1a2332]/55 to-transparent" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative mx-auto w-full max-w-[1120px] px-6 pt-24 pb-16",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-medium tracking-[0.16em] text-white/70 uppercase",
										children: "Design · Supply · Install"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
										className: "mt-3 max-w-3xl font-['Cormorant_Garamond'] text-5xl leading-[1.05] font-medium sm:text-7xl",
										children: [
											"Bathrooms designed",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
											"with intention"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-6 max-w-xl text-lg font-light text-white/85",
										children: "Calm, beautifully crafted bathrooms tailored to your home. From the first conversation to the last tile."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-8 flex flex-wrap gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "#contact",
											className: "rounded-md bg-white px-6 py-3.5 text-sm font-medium text-[#1a2332]",
											children: "Start your project"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "#portfolio",
											className: "rounded-md border border-white/50 px-6 py-3.5 text-sm font-medium text-white",
											children: "View our work"
										})]
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "bg-white py-20",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto grid max-w-[1120px] items-center gap-12 px-6 md:grid-cols-[1.4fr_1fr]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-['Cormorant_Garamond'] text-4xl font-medium",
									children: "Where your bathroom journey begins"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-5 text-[#5c5c5c]",
									children: "Every project starts with listening. We take time to understand how you use the space, what you love, and what needs to work harder. Then we design, supply and install with care."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 text-[#5c5c5c]",
									children: "Whether you need a complete renovation, a layout rethink, or a refined upgrade, we guide every decision with clarity."
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid gap-4",
								children: [
									["12+", "Years of experience"],
									["480+", "Bathrooms completed"],
									["5.0", "Average client rating"]
								].map(([n, l]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-md border border-[#e5e2dc] bg-[#f3f1ed] px-6 py-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-['Cormorant_Garamond'] text-4xl text-[#2c3e50]",
										children: n
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm text-[#5c5c5c]",
										children: l
									})]
								}, l))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "services",
						className: "py-20",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-[1120px] px-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mx-auto mb-12 max-w-xl text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs tracking-[0.16em] text-[#5c5c5c] uppercase",
									children: "What we offer"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-2 font-['Cormorant_Garamond'] text-4xl font-medium",
									children: "Services tailored to your project"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-4",
								children: [
									[
										"01",
										"Full bathroom renovation",
										"Complete strip-out and rebuild. New layout, plumbing, tiling, fixtures and finishes — managed from start to finish."
									],
									[
										"02",
										"Design & supply",
										"Bespoke design with detailed plans and product specification. We source materials and coordinate delivery."
									],
									[
										"03",
										"Walk-in showers & wet rooms",
										"Modern, accessible shower spaces with thoughtful drainage, screening and storage."
									],
									[
										"04",
										"En-suites & cloakrooms",
										"Smaller rooms that still feel considered — maximising storage, light and a sense of calm."
									]
								].map(([n, t, d]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "rounded-md border border-[#e5e2dc] bg-white p-7",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-['Cormorant_Garamond'] text-2xl text-[#2c3e50]/50",
											children: n
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-3 font-['Cormorant_Garamond'] text-2xl font-medium",
											children: t
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-sm leading-relaxed text-[#5c5c5c]",
											children: d
										})
									]
								}, n))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "process",
						className: "bg-white py-20",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-[1120px] px-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mx-auto mb-12 max-w-xl text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs tracking-[0.16em] text-[#5c5c5c] uppercase",
										children: "How we work"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "mt-2 font-['Cormorant_Garamond'] text-4xl font-medium",
										children: "A clear, calm process"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-[#5c5c5c]",
										children: "You always know what happens next."
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
								className: "grid gap-8 sm:grid-cols-2 lg:grid-cols-5",
								children: steps.map(([title, text], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "text-center",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#2c3e50] text-sm text-white",
											children: i + 1
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-4 font-['Cormorant_Garamond'] text-xl font-medium",
											children: title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-sm text-[#5c5c5c]",
											children: text
										})
									]
								}, title))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "portfolio",
						className: "bg-[#f3f1ed] py-20",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-[1120px] px-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mx-auto mb-12 max-w-xl text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs tracking-[0.16em] text-[#5c5c5c] uppercase",
										children: "Selected work"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "mt-2 font-['Cormorant_Garamond'] text-4xl font-medium",
										children: "Recent projects"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-[#5c5c5c]",
										children: "Real rooms, finished properly — not stock filler."
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid gap-6 md:grid-cols-2 lg:grid-cols-3",
								children: projects.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "overflow-hidden rounded-md border border-[#e5e2dc] bg-white",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative h-56",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: p.src,
											alt: p.title,
											className: "h-full w-full object-cover"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "absolute bottom-3 left-3 bg-white/92 px-2.5 py-1 text-[11px] font-medium tracking-wide uppercase",
											children: p.tag
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-['Cormorant_Garamond'] text-2xl font-medium",
												children: p.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1 text-sm text-[#5c5c5c]",
												children: p.text
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: "#contact",
												className: "mt-3 inline-block text-sm font-medium text-[#2c3e50] underline-offset-2 hover:underline",
												children: "Enquire about similar"
											})
										]
									})]
								}, p.title))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "about",
						className: "bg-white py-20",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto grid max-w-[1120px] items-center gap-12 px-6 md:grid-cols-[1.3fr_1fr]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs tracking-[0.16em] text-[#5c5c5c] uppercase",
									children: "About us"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-2 font-['Cormorant_Garamond'] text-4xl font-medium",
									children: "Craftsmanship and calm guidance"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-5 text-[#5c5c5c]",
									children: "Haven Bathrooms grew from a simple belief: a renovation should feel considered, not chaotic. Design sensitivity and solid technical knowledge, so the finished space looks right and works for years."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-6 space-y-2 text-sm text-[#5c5c5c]",
									children: [
										"Fully insured, experienced installers",
										"Premium brands and carefully chosen materials",
										"Transparent pricing and realistic timelines",
										"Aftercare guidance when the project is complete"
									].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#2c3e50]" }), item]
									}, item))
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/photos/detail.jpg",
								alt: "Brass tap and marble vanity detail",
								className: "h-80 w-full rounded-md object-cover"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
								className: "mt-3 text-sm text-[#5c5c5c]",
								children: "One point of contact from first sketch to final silicone."
							})] })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-20",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-[1120px] px-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mb-10 text-center font-['Cormorant_Garamond'] text-4xl font-medium",
								children: "What people say"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid gap-5 md:grid-cols-3",
								children: [
									["The process was calm and well organised from the first meeting. The finished bathroom is exactly what we hoped for — better, actually.", "Sarah & James, family bathroom"],
									["They listened carefully, suggested improvements we had not thought of, and the installation team were respectful and tidy.", "Elena, master en-suite"],
									["We had a tight space and a clear budget. Haven delivered a beautiful, practical result without any drama.", "Michael, cloakroom"]
								].map(([quote, who]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", {
									className: "rounded-md border border-[#e5e2dc] bg-white p-7",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-['Cormorant_Garamond'] text-xl leading-snug italic",
										children: [
											"“",
											quote,
											"”"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("cite", {
										className: "mt-5 block text-sm text-[#5c5c5c] not-italic",
										children: ["— ", who]
									})]
								}, who))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "contact",
						className: "bg-white py-20",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto grid max-w-[1120px] gap-12 px-6 md:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs tracking-[0.16em] text-[#5c5c5c] uppercase",
									children: "Get in touch"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-2 font-['Cormorant_Garamond'] text-4xl font-medium",
									children: "Ready to begin?"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 text-[#5c5c5c]",
									children: "Tell us a little about your project. We will arrange a no-obligation consultation."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-8 space-y-4 text-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Phone" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
											"+44 (0) 20 7946 0000"
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Email" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
											"hello@havenbathrooms.example"
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Studio" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
											"By appointment"
										] })
									]
								})
							] }), sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center rounded-md border border-[#e5e2dc] bg-[#f3f1ed] p-8",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-['Cormorant_Garamond'] text-3xl",
									children: "Thank you. We will reply within one working day."
								})
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								className: "rounded-md border border-[#e5e2dc] bg-[#f3f1ed] p-7",
								onSubmit: (e) => {
									e.preventDefault();
									setSent(true);
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "mb-4 block text-sm font-medium",
										children: ["Name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											required: true,
											name: "name",
											className: "mt-1 w-full rounded-md border border-[#e5e2dc] bg-white px-3 py-2.5"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "mb-4 block text-sm font-medium",
										children: ["Email", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											required: true,
											type: "email",
											name: "email",
											className: "mt-1 w-full rounded-md border border-[#e5e2dc] bg-white px-3 py-2.5"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "mb-4 block text-sm font-medium",
										children: ["Project type", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											name: "project",
											className: "mt-1 w-full rounded-md border border-[#e5e2dc] bg-white px-3 py-2.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Full bathroom renovation" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "En-suite" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Walk-in shower / wet room" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Cloakroom" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Design & supply only" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Not sure yet" })
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "mb-5 block text-sm font-medium",
										children: ["Message", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											name: "message",
											rows: 4,
											className: "mt-1 w-full rounded-md border border-[#e5e2dc] bg-white px-3 py-2.5"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										className: "w-full rounded-md bg-[#2c3e50] py-3 text-sm font-medium text-white",
										children: "Send enquiry"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-center text-xs text-[#5c5c5c]",
										children: "Demo form — nothing is stored or emailed."
									})
								]
							})]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "bg-[#1a1a1a] px-6 py-12 text-sm text-white/70",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-[1120px] flex-col gap-6 sm:flex-row sm:justify-between",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-['Cormorant_Garamond'] text-2xl text-white",
							children: "Haven Bathrooms"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2",
							children: "Thoughtful bathroom design and installation."
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#services",
									children: "Services"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#portfolio",
									children: "Portfolio"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#contact",
									children: "Contact"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-xs",
							children: "© 2026 Haven Bathrooms. A design sample inspired by clear, portfolio-led bathroom studios."
						})
					]
				})
			})
		]
	});
}
//#endregion
export { Home as component };
