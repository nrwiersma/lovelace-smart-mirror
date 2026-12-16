// node_modules/@lit/reactive-element/css-tag.js
var e = globalThis, t = e.ShadowRoot && (e.ShadyCSS === void 0 || e.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, n = Symbol(), r = /* @__PURE__ */ new WeakMap(), i = class {
	constructor(e, t, r) {
		if (this._$cssResult$ = !0, r !== n) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, n = this.t;
		if (t && e === void 0) {
			let t = n !== void 0 && n.length === 1;
			t && (e = r.get(n)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), t && r.set(n, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, a = (e) => new i(typeof e == "string" ? e : e + "", void 0, n), o = (e, ...t) => new i(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, n), s = (n, r) => {
	if (t) n.adoptedStyleSheets = r.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let t of r) {
		let r = document.createElement("style"), i = e.litNonce;
		i !== void 0 && r.setAttribute("nonce", i), r.textContent = t.cssText, n.appendChild(r);
	}
}, c = t ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return a(t);
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: f, getOwnPropertySymbols: p, getPrototypeOf: m } = Object, h = globalThis, ee = h.trustedTypes, te = ee ? ee.emptyScript : "", ne = h.reactiveElementPolyfillSupport, g = (e, t) => e, re = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? te : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, ie = (e, t) => !l(e, t), ae = {
	attribute: !0,
	type: String,
	converter: re,
	reflect: !1,
	useDefault: !1,
	hasChanged: ie
};
Symbol.metadata ??= Symbol("metadata"), h.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var _ = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = ae) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && u(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = d(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? ae;
	}
	static _$Ei() {
		if (this.hasOwnProperty(g("elementProperties"))) return;
		let e = m(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(g("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(g("properties"))) {
			let e = this.properties, t = [...f(e), ...p(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(1 / 0).reverse());
			for (let e of n) t.unshift(c(e));
		} else e !== void 0 && t.push(c(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
	}
	constructor() {
		super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
	}
	_$Ev() {
		this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
	}
	addController(e) {
		(this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
	}
	removeController(e) {
		this._$EO?.delete(e);
	}
	_$E_() {
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return s(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach((e) => e.hostDisconnected?.());
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? re : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? re : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? ie)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
	}
	_$EM() {
		this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
	}
	get updateComplete() {
		return this.getUpdateComplete();
	}
	getUpdateComplete() {
		return this._$ES;
	}
	shouldUpdate(e) {
		return !0;
	}
	update(e) {
		this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
_.elementStyles = [], _.shadowRootOptions = { mode: "open" }, _[g("elementProperties")] = /* @__PURE__ */ new Map(), _[g("finalized")] = /* @__PURE__ */ new Map(), ne?.({ ReactiveElement: _ }), (h.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var oe = globalThis, se = (e) => e, v = oe.trustedTypes, ce = v ? v.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, le = "$lit$", y = `lit$${Math.random().toFixed(9).slice(2)}$`, ue = "?" + y, de = `<${ue}>`, b = document, x = () => b.createComment(""), S = (e) => e === null || typeof e != "object" && typeof e != "function", fe = Array.isArray, pe = (e) => fe(e) || typeof e?.[Symbol.iterator] == "function", me = "[ 	\n\f\r]", C = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, he = /-->/g, ge = />/g, w = RegExp(`>|${me}(?:([^\\s"'>=/]+)(${me}*=${me}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`, "g"), _e = /'/g, ve = /"/g, ye = /^(?:script|style|textarea|title)$/i, be = (e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}), T = be(1), E = be(2), D = Symbol.for("lit-noChange"), O = Symbol.for("lit-nothing"), xe = /* @__PURE__ */ new WeakMap(), k = b.createTreeWalker(b, 129);
function Se(e, t) {
	if (!fe(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return ce === void 0 ? t : ce.createHTML(t);
}
var Ce = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = C;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === C ? c[1] === "!--" ? o = he : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = w) : (ye.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = w) : o = ge : o === w ? c[0] === ">" ? (o = i ?? C, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? w : c[3] === "\"" ? ve : _e) : o === ve || o === _e ? o = w : o === he || o === ge ? o = C : (o = w, i = void 0);
		let d = o === w && e[t + 1].startsWith("/>") ? " " : "";
		a += o === C ? n + de : l >= 0 ? (r.push(s), n.slice(0, l) + le + n.slice(l) + y + d) : n + y + (l === -2 ? t : d);
	}
	return [Se(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, we = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = Ce(t, n);
		if (this.el = e.createElement(l, r), k.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = k.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(le)) {
					let t = u[o++], n = i.getAttribute(e).split(y), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? Ee : r[1] === "?" ? De : r[1] === "@" ? Oe : M
					}), i.removeAttribute(e);
				} else e.startsWith(y) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (ye.test(i.tagName)) {
					let e = i.textContent.split(y), t = e.length - 1;
					if (t > 0) {
						i.textContent = v ? v.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], x()), k.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], x());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === ue) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(y, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += y.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = b.createElement("template");
		return n.innerHTML = e, n;
	}
};
function A(e, t, n = e, r) {
	if (t === D) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = S(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = A(e, i._$AS(e, t.values), i, r)), t;
}
var Te = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? b).importNode(t, !0);
		k.currentNode = r;
		let i = k.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new j(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new ke(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = k.nextNode(), a++);
		}
		return k.currentNode = b, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, j = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = O, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = A(this, e, t), S(e) ? e === O || e == null || e === "" ? (this._$AH !== O && this._$AR(), this._$AH = O) : e !== this._$AH && e !== D && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? pe(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== O && S(this._$AH) ? this._$AA.nextSibling.data = e : this.T(b.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = we.createElement(Se(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new Te(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = xe.get(e.strings);
		return t === void 0 && xe.set(e.strings, t = new we(e)), t;
	}
	k(t) {
		fe(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(x()), this.O(x()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = se(e).nextSibling;
			se(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, M = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = O, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = O;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = A(this, e, t, 0), a = !S(e) || e !== this._$AH && e !== D, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = A(this, r[n + o], t, o), s === D && (s = this._$AH[o]), a ||= !S(s) || s !== this._$AH[o], s === O ? e = O : e !== O && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === O ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, Ee = class extends M {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === O ? void 0 : e;
	}
}, De = class extends M {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== O);
	}
}, Oe = class extends M {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = A(this, e, t, 0) ?? O) === D) return;
		let n = this._$AH, r = e === O && n !== O || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== O && (n === O || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, ke = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		A(this, e);
	}
}, Ae = {
	M: le,
	P: y,
	A: ue,
	C: 1,
	L: Ce,
	R: Te,
	D: pe,
	V: A,
	I: j,
	H: M,
	N: De,
	U: Oe,
	B: Ee,
	F: ke
};
(0, oe.litHtmlPolyfillSupport)?.(we, j), (oe.litHtmlVersions ??= []).push("3.3.3");
var je = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new j(t.insertBefore(x(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, Me = globalThis, N = class extends _ {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = je(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return D;
	}
};
N._$litElement$ = !0, N.finalized = !0, Me.litElementHydrateSupport?.({ LitElement: N }), (0, Me.litElementPolyfillSupport)?.({ LitElement: N }), (Me.litElementVersions ??= []).push("4.2.2");
// node_modules/lit-html/directive.js
var Ne = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, Pe = (e) => (...t) => ({
	_$litDirective$: e,
	values: t
}), Fe = class {
	constructor(e) {}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AT(e, t, n) {
		this._$Ct = e, this._$AM = t, this._$Ci = n;
	}
	_$AS(e, t) {
		return this.update(e, t);
	}
	update(e, t) {
		return this.render(...t);
	}
}, { I: Ie } = Ae, Le = (e) => e, Re = () => document.createComment(""), P = (e, t, n) => {
	let r = e._$AA.parentNode, i = t === void 0 ? e._$AB : t._$AA;
	if (n === void 0) n = new Ie(r.insertBefore(Re(), i), r.insertBefore(Re(), i), e, e.options);
	else {
		let t = n._$AB.nextSibling, a = n._$AM, o = a !== e;
		if (o) {
			let t;
			n._$AQ?.(e), n._$AM = e, n._$AP !== void 0 && (t = e._$AU) !== a._$AU && n._$AP(t);
		}
		if (t !== i || o) {
			let e = n._$AA;
			for (; e !== t;) {
				let t = Le(e).nextSibling;
				Le(r).insertBefore(e, i), e = t;
			}
		}
	}
	return n;
}, F = (e, t, n = e) => (e._$AI(t, n), e), ze = {}, Be = (e, t = ze) => e._$AH = t, Ve = (e) => e._$AH, He = (e) => {
	e._$AR(), e._$AA.remove();
}, Ue = (e, t, n) => {
	let r = /* @__PURE__ */ new Map();
	for (let i = t; i <= n; i++) r.set(e[i], i);
	return r;
}, We = Pe(class extends Fe {
	constructor(e) {
		if (super(e), e.type !== Ne.CHILD) throw Error("repeat() can only be used in text expressions");
	}
	dt(e, t, n) {
		let r;
		n === void 0 ? n = t : t !== void 0 && (r = t);
		let i = [], a = [], o = 0;
		for (let t of e) i[o] = r ? r(t, o) : o, a[o] = n(t, o), o++;
		return {
			values: a,
			keys: i
		};
	}
	render(e, t, n) {
		return this.dt(e, t, n).values;
	}
	update(e, [t, n, r]) {
		let i = Ve(e), { values: a, keys: o } = this.dt(t, n, r);
		if (!Array.isArray(i)) return this.ut = o, a;
		let s = this.ut ??= [], c = [], l, u, d = 0, f = i.length - 1, p = 0, m = a.length - 1;
		for (; d <= f && p <= m;) if (i[d] === null) d++;
		else if (i[f] === null) f--;
		else if (s[d] === o[p]) c[p] = F(i[d], a[p]), d++, p++;
		else if (s[f] === o[m]) c[m] = F(i[f], a[m]), f--, m--;
		else if (s[d] === o[m]) c[m] = F(i[d], a[m]), P(e, c[m + 1], i[d]), d++, m--;
		else if (s[f] === o[p]) c[p] = F(i[f], a[p]), P(e, i[d], i[f]), f--, p++;
		else if (l === void 0 && (l = Ue(o, p, m), u = Ue(s, d, f)), l.has(s[d])) {
			if (l.has(s[f])) {
				let t = u.get(o[p]), n = t === void 0 ? null : i[t];
				if (n === null) {
					let t = P(e, i[d]);
					F(t, a[p]), c[p] = t;
				} else c[p] = F(n, a[p]), P(e, i[d], n), i[t] = null;
				p++;
			} else He(i[f]), f--;
		} else He(i[d]), d++;
		for (; p <= m;) {
			let t = P(e, c[m + 1]);
			F(t, a[p]), c[p++] = t;
		}
		for (; d <= f;) {
			let e = i[d++];
			e !== null && He(e);
		}
		return this.ut = o, Be(e, c), D;
	}
}), Ge = [
	"top-left",
	"top-center",
	"top-right",
	"middle-center",
	"bottom-left",
	"bottom-center",
	"bottom-right"
], Ke = "middle-center";
function qe(e) {
	let t = e?.view_layout?.region;
	return Ge.includes(t ?? "") ? t : Ke;
}
function Je(e) {
	let t = Object.fromEntries(Ge.map((e) => [e, []]));
	return e.forEach((e, n) => t[qe(e)].push(n)), t;
}
// src/layout/move.ts
function Ye(e, t, n, r) {
	if (t < 0 || t >= e.length) return e;
	let i = {
		...e[t],
		view_layout: {
			...e[t].view_layout,
			region: n
		}
	}, a = e.filter((e, n) => n !== t), o = Je(a)[n], s = a.length;
	r < o.length ? s = o[Math.max(r, 0)] : o.length > 0 && (s = o[o.length - 1] + 1);
	let c = [...a];
	return c.splice(s, 0, i), c;
}
function Xe(e, t, n, r) {
	return qe(e[t]) === n && Je(e)[n].indexOf(t) === r;
}
// src/layout/smart-mirror-layout.ts
var Ze = {
	"top-left": "Top left",
	"top-center": "Top center",
	"top-right": "Top right",
	"middle-center": "Middle",
	"bottom-left": "Bottom left",
	"bottom-center": "Bottom center",
	"bottom-right": "Bottom right"
}, Qe = {
	delay: 100,
	delayOnTouchOnly: !0,
	direction: "vertical",
	invertedSwapThreshold: .7,
	group: "smart-mirror-card"
}, $e = 1920, et = 1080, tt = "smart-mirror-orientation", nt = 200, rt = class extends N {
	constructor(...e) {
		super(...e), this.cards = [], this._scale = 1, this._portrait = localStorage.getItem(tt) === "portrait", this._sortable = !!customElements.get("ha-sortable"), this.wrappers = /* @__PURE__ */ new WeakMap(), this.editorLoaded = !1;
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			lovelace: { attribute: !1 },
			narrow: { attribute: !1 },
			index: { attribute: !1 },
			cards: { attribute: !1 },
			_config: { state: !0 },
			_scale: { state: !0 },
			_portrait: { state: !0 },
			_sortable: { state: !0 }
		};
	}
	setConfig(e) {
		this._config = e;
	}
	connectedCallback() {
		super.connectedCallback(), this.resizeObserver = new ResizeObserver(() => this.updateScale()), this.resizeObserver.observe(this), this._sortable || customElements.whenDefined("ha-sortable").then(() => this._sortable = !0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this.resizeObserver?.disconnect();
	}
	lovelaceView() {
		return this.lovelace ?? {};
	}
	editMode() {
		return !!this.lovelaceView().editMode;
	}
	stageSize() {
		return this._portrait ? {
			width: et,
			height: $e
		} : {
			width: $e,
			height: et
		};
	}
	updateScale() {
		if (!this.editMode()) return;
		let { width: e, height: t } = this.stageSize(), n = Math.min(this.clientWidth / e, (window.innerHeight - nt) / t, 1);
		n > 0 && Math.abs(n - this._scale) > .001 && (this._scale = n);
	}
	toggleOrientation() {
		this._portrait = !this._portrait, localStorage.setItem(tt, this._portrait ? "portrait" : "landscape"), this.updateComplete.then(() => this.updateScale());
	}
	loadEditor() {
		if (!this.editorLoaded) {
			this.editorLoaded = !0;
			for (let e of ["hui-masonry-view", "hui-sections-view"]) try {
				let t = document.createElement(e);
				t.lovelace = { editMode: !0 }, t.willUpdate?.(/* @__PURE__ */ new Map());
			} catch {}
		}
	}
	cardElement(e) {
		let t = this.cards[e];
		if (!this.editMode()) return t.editMode = !1, t;
		let n = this.wrappers.get(t);
		return n || (n = document.createElement("hui-card-options"), this.wrappers.set(t, n)), n.hass = this.hass, n.lovelace = this.lovelace, n.path = [this.index, e], t.editMode = !0, t.parentElement !== n && n.appendChild(t), n;
	}
	saveCards(e) {
		let t = this.lovelaceView(), n = t.config?.views;
		if (!t.config || !n || this.index === void 0) return;
		let r = n.map((t, n) => n === this.index ? {
			...t,
			cards: e
		} : t);
		t.saveConfig?.({
			...t.config,
			views: r
		});
	}
	currentCards() {
		return this._config?.cards ?? [];
	}
	place(e, t, n) {
		let r = this.currentCards();
		e !== void 0 && Number.isInteger(e) && (Xe(r, e, t, n) || this.saveCards(Ye(r, e, t, n)));
	}
	onMoved(e, t, n) {
		n.stopPropagation();
		let { oldIndex: r, newIndex: i } = n.detail;
		this.place(t[r], e, i);
	}
	onAdded(e, t) {
		t.stopPropagation(), this.place(t.detail.data, e, t.detail.index);
	}
	onRemoved(e) {
		e.stopPropagation();
	}
	addCard(e) {
		this.pendingAdd = {
			region: e,
			count: this.currentCards().length
		}, this.dispatchEvent(new CustomEvent("ll-create-card"));
	}
	applyPendingAdd() {
		let e = this.pendingAdd;
		if (!e) return;
		let t = this.currentCards();
		if (t.length < e.count) {
			this.pendingAdd = void 0;
			return;
		}
		if (t.length === e.count) return;
		this.pendingAdd = void 0;
		let n = t.length - 1;
		t[n]?.view_layout?.region || this.saveCards(Ye(t, n, e.region, 1e400));
	}
	willUpdate(e) {
		if (e.has("lovelace") && (this.toggleAttribute("edit-mode", this.editMode()), this.editMode() ? (this.loadEditor(), this.updateScale()) : this.pendingAdd = void 0), e.has("hass") || e.has("lovelace")) for (let e of this.cards) e.hass = this.hass;
	}
	updated(e) {
		e.has("_config") && this.applyPendingAdd(), e.has("_portrait") && this.updateScale();
	}
	renderModules(e) {
		return this.editMode() ? T`${We(e, (e) => this.cards[e], (e) => T`<div class="module" .sortableData=${e}>${this.cardElement(e)}</div>`)}` : T`${e.map((e) => T`<div class="module">${this.cardElement(e)}</div>`)}`;
	}
	renderRegion(e, t) {
		let n = `region ${e.replace("-", " ")}`;
		if (!this.editMode()) return T`<div class=${n}><div class="container">${this.renderModules(t)}</div></div>`;
		let r = T`<div class="container">
      <div class="label">${Ze[e]}</div>
      ${this.renderModules(t)}
      <button class="add" title="Add card to ${Ze[e]}" @click=${() => this.addCard(e)}>
        <ha-icon .icon=${"mdi:plus"}></ha-icon>
      </button>
    </div>`;
		return T`<div class=${n}>
      ${this._sortable ? T`<ha-sortable
            draggable-selector=".module"
            invert-swap
            .rollback=${!1}
            .options=${Qe}
            @item-moved=${(n) => this.onMoved(e, t, n)}
            @item-added=${(t) => this.onAdded(e, t)}
            @item-removed=${this.onRemoved}
          >
            ${r}
          </ha-sortable>` : r}
    </div>`;
	}
	renderStage() {
		let e = Je(this._config?.cards ?? []), t = (t) => e[t].filter((e) => this.cards[e]);
		return T`
      <div class="region top bar">
        ${this.renderRegion("top-left", t("top-left"))}
        ${this.renderRegion("top-center", t("top-center"))}
        ${this.renderRegion("top-right", t("top-right"))}
      </div>
      ${this.renderRegion("middle-center", t("middle-center"))}
      <div class="region bottom bar">
        ${this.renderRegion("bottom-left", t("bottom-left"))}
        ${this.renderRegion("bottom-center", t("bottom-center"))}
        ${this.renderRegion("bottom-right", t("bottom-right"))}
      </div>
    `;
	}
	render() {
		if (!this.editMode()) return T`<div class="viewport"><div class="stage">${this.renderStage()}</div></div>`;
		let { width: e, height: t } = this.stageSize(), n = this._scale;
		return T`
      <div class="toolbar">
        <span>Drag cards between regions, or use + to add one to a region.</span>
        <button @click=${this.toggleOrientation}>${this._portrait ? "Portrait" : "Landscape"}</button>
      </div>
      <div class="viewport" style="width:${e * n}px;height:${t * n}px">
        <div class="stage" style="width:${e}px;height:${t}px;transform:scale(${n})">
          ${this.renderStage()}
        </div>
      </div>
    `;
	}
	static {
		this.styles = o`
    :host {
      display: block;
      position: relative;
      box-sizing: border-box;
      width: 100%;
      margin: 0 auto;
      height: calc(100vh - 120px);
      min-height: 100%;
      background: #000;
      color: #aaa;
      font-family: 'Roboto Condensed', Roboto, sans-serif;
      font-weight: 400;
      font-size: 2em;
      line-height: 1.5em;
      overflow: hidden;
      -webkit-font-smoothing: antialiased;
      --ha-card-background: transparent;
      --card-background-color: transparent;
      --ha-card-box-shadow: none;
      --ha-card-border-width: 0;
      --ha-card-border-color: transparent;
      --ha-card-border-radius: 0;
      --ha-card-backdrop-filter: none;
      --primary-text-color: #fff;
      --secondary-text-color: #999;
    }

    .viewport {
      position: absolute;
      inset: 0;
    }

    .stage {
      position: absolute;
      inset: 0;
      transform-origin: top left;
    }

    :host([edit-mode]) {
      height: auto;
      min-height: 0;
      padding-bottom: 24px;
    }

    :host([edit-mode]) .viewport {
      position: relative;
      inset: auto;
      margin: 0 auto;
      overflow: hidden;
      outline: 1px solid #444;
    }

    :host([edit-mode]) .stage {
      inset: auto;
      top: 0;
      left: 0;
    }

    .toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 8px 16px;
      font-size: 14px;
      line-height: 20px;
      font-family: Roboto, sans-serif;
      color: #999;
    }

    .toolbar button {
      font: inherit;
      color: #fff;
      background: transparent;
      border: 1px solid #666;
      border-radius: 16px;
      padding: 4px 12px;
      cursor: pointer;
    }

    ha-sortable {
      display: contents;
    }

    :host([edit-mode]) .container {
      min-width: 240px;
      min-height: 120px;
      border: 2px dashed #555;
      border-radius: 8px;
      box-sizing: border-box;
    }

    :host([edit-mode]) .region.top .container,
    :host([edit-mode]) .region.bottom .container {
      margin: 8px;
    }

    .label {
      font-size: 20px;
      line-height: 28px;
      letter-spacing: 1px;
      text-transform: uppercase;
      color: #777;
      padding: 4px 12px;
      pointer-events: none;
    }

    .add {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 64px;
      height: 64px;
      margin: 12px auto;
      font-size: 32px;
      color: #fff;
      background: transparent;
      border: 2px dashed #888;
      border-radius: 50%;
      cursor: pointer;
    }

    .add:hover {
      border-style: solid;
    }

    .sortable-ghost {
      opacity: 0.4;
    }

    .region {
      position: absolute;
    }

    .region.right {
      right: 0;
      text-align: right;
    }

    .region.left {
      text-align: left;
    }

    .region.top {
      top: 0;
    }

    .region.bottom {
      bottom: 0;
    }

    .region.bar {
      display: flex;
      width: 100%;
      text-align: center;
    }

    .region.top.bar {
      align-items: flex-start;
    }

    .region.bottom.bar {
      align-items: flex-end;
    }

    .region.bar > .region {
      position: static;
    }

    .region.bar > .region.center {
      flex: 1;
      min-width: 0;
    }

    .region.middle.center {
      top: 50%;
      width: 100%;
      text-align: center;
      transform: translateY(-50%);
    }

    .region.center .module > * {
      display: block;
      width: 100%;
    }

    .region.top .container {
      margin-bottom: 25px;
    }

    .region.bottom .container {
      margin-top: 25px;
    }

    .container:empty {
      margin: 0;
    }

    .module {
      margin-bottom: 30px;
    }

    .region.bottom .module {
      margin-top: 30px;
      margin-bottom: 0;
    }
  `;
	}
};
// src/layout/index.ts
customElements.get("smart-mirror-layout") || customElements.define("smart-mirror-layout", rt);
// src/cards/clock/format.ts
var it = /\[([^\]]*)\]|YYYY|YY|MMMM|MMM|MM|M|dddd|ddd|DD|D|HH|H|hh|h|mm|m|ss|s|A|a/g;
function at(e, t, n = {}) {
	let { locale: r, timeZone: i } = n, a = (t) => {
		let n = {};
		for (let a of new Intl.DateTimeFormat(r, {
			timeZone: i,
			hourCycle: "h23",
			...t
		}).formatToParts(e)) n[a.type] = a.value;
		return n;
	}, o = (e) => e.padStart(2, "0"), s = a({
		year: "numeric",
		month: "numeric",
		day: "numeric",
		hour: "numeric",
		minute: "numeric",
		second: "numeric"
	}), c = Number(s.hour) % 24, l = String(c % 12 || 12), u = c >= 12;
	return t.replace(it, (e, t) => {
		switch (e) {
			case "YYYY": return s.year;
			case "YY": return s.year.slice(-2);
			case "MMMM": return a({ month: "long" }).month;
			case "MMM": return a({ month: "short" }).month;
			case "MM": return o(s.month);
			case "M": return s.month;
			case "dddd": return a({ weekday: "long" }).weekday;
			case "ddd": return a({ weekday: "short" }).weekday;
			case "DD": return o(s.day);
			case "D": return s.day;
			case "HH": return o(String(c));
			case "H": return String(c);
			case "hh": return o(l);
			case "h": return l;
			case "mm": return o(s.minute);
			case "m": return s.minute;
			case "ss": return o(s.second);
			case "s": return s.second;
			case "A": return u ? "PM" : "AM";
			case "a": return u ? "pm" : "am";
			default: return t ?? e;
		}
	});
}
// src/cards/clock/clock-card.ts
var ot = "HH:mm", st = "dddd, MMMM D", ct = class extends N {
	constructor(...e) {
		super(...e), this._now = /* @__PURE__ */ new Date();
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			_config: { state: !0 },
			_now: { state: !0 }
		};
	}
	static getStubConfig() {
		return {};
	}
	setConfig(e) {
		if (e.time_zone) try {
			new Intl.DateTimeFormat(void 0, { timeZone: e.time_zone });
		} catch {
			throw Error(`Invalid time_zone: ${e.time_zone}`);
		}
		this._config = e;
	}
	getCardSize() {
		return 2;
	}
	connectedCallback() {
		super.connectedCallback(), this._now = /* @__PURE__ */ new Date(), this._timer = window.setInterval(() => this._now = /* @__PURE__ */ new Date(), 1e3);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), window.clearInterval(this._timer);
	}
	render() {
		if (!this._config) return O;
		let e = {
			locale: this.hass?.locale?.language,
			timeZone: this._config.time_zone
		};
		return T`
      <div class="clock">
        <div class="time">${at(this._now, this._config.time_format ?? ot, e)}</div>
        <div class="date">${at(this._now, this._config.date_format ?? st, e)}</div>
      </div>
    `;
	}
	static {
		this.styles = o`
    :host {
      display: block;
      font-size: 30px;
      line-height: 35px;
      font-weight: 300;
      font-family: var(--smart-mirror-date-font, 'Roboto Condensed', 'Arial Narrow', Roboto, sans-serif);
    }

    .time {
      color: #fff;
      font-family: var(--smart-mirror-time-font, Roboto, 'Helvetica Neue', Arial, sans-serif);
      font-size: 95px;
      line-height: 95px;
      letter-spacing: 0;
    }

    .date {
      color: #ccc;
    }
  `;
	}
};
customElements.get("smart-mirror-clock") || customElements.define("smart-mirror-clock", ct), window.customCards = window.customCards || [], window.customCards.push({
	type: "smart-mirror-clock",
	name: "Smart Mirror Clock",
	description: "A large time with the date underneath, for smart mirrors."
});
// src/cards/weather/weather-editor.ts
var lt = [
	{
		name: "entity",
		required: !0,
		selector: { entity: { domain: "weather" } }
	},
	{
		name: "forecast_days",
		selector: { number: {
			min: 0,
			max: 6,
			mode: "box"
		} }
	},
	{
		name: "show_details",
		selector: { boolean: {} }
	}
], ut = {
	entity: "Weather entity",
	forecast_days: "Forecast days",
	show_details: "Show max, min and rain"
}, dt = class extends N {
	static {
		this.properties = {
			hass: { attribute: !1 },
			_config: { state: !0 }
		};
	}
	setConfig(e) {
		this._config = e;
	}
	changed(e) {
		this.dispatchEvent(new CustomEvent("config-changed", {
			detail: { config: e.detail.value },
			bubbles: !0,
			composed: !0
		}));
	}
	render() {
		let e = {
			forecast_days: 3,
			show_details: !0,
			...this._config
		};
		return T`<ha-form
      .hass=${this.hass}
      .data=${e}
      .schema=${lt}
      .computeLabel=${(e) => ut[e.name] ?? e.name}
      @value-changed=${this.changed}
    ></ha-form>`;
	}
};
customElements.get("smart-mirror-weather-editor") || customElements.define("smart-mirror-weather-editor", dt);
// src/cards/weather/icons.ts
var ft = {
	clear: "data:image/svg+xml,%3Csvg id='weather-icon-clear' class='weather-icon weather-icon-white clear' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cstyle%3E.st0%7Bfill:%23F4A71D;%7D%3C/style%3E%3Cg id='clear'%3E%3Cpath class='st0' d='M32.9 19.2c-.7 0-1.3-.6-1.3-1.3v-4.6c0-.7.6-1.3 1.3-1.3.7 0 1.3.6 1.3 1.3v4.6c0 .7-.6 1.3-1.3 1.3zM32.9 53.8c-.7 0-1.3-.6-1.3-1.3v-4.6c0-.7.6-1.3 1.3-1.3.7 0 1.3.6 1.3 1.3v4.6c0 .7-.6 1.3-1.3 1.3zM17.9 34.2h-4.6c-.7 0-1.3-.6-1.3-1.3 0-.7.6-1.3 1.3-1.3h4.6c.7 0 1.3.6 1.3 1.3 0 .7-.6 1.3-1.3 1.3zM52.5 34.2h-4.6c-.7 0-1.3-.6-1.3-1.3 0-.7.6-1.3 1.3-1.3h4.6c.7 0 1.3.6 1.3 1.3 0 .7-.6 1.3-1.3 1.3zM44 23.5c-.3 0-.7-.1-.9-.4-.5-.5-.5-1.4 0-1.9l3.2-3.2c.5-.5 1.4-.5 1.9 0s.5 1.4 0 1.9L45 23.1c-.3.3-.7.4-1 .4zM19.1 48.4c-.3 0-.7-.1-.9-.4-.5-.5-.5-1.4 0-1.9l3.2-3.2c.5-.5 1.4-.5 1.9 0s.5 1.4 0 1.9L20 48c-.2.3-.6.4-.9.4zM47.2 48.2c-.3 0-.7-.1-.9-.4l-3.2-3.2c-.5-.5-.5-1.4 0-1.9s1.4-.5 1.9 0l3.2 3.2c.5.5.5 1.4 0 1.9-.3.3-.6.4-1 .4zM22.3 23.7c-.3 0-.7-.1-.9-.4l-3.2-3.2c-.5-.5-.5-1.4 0-1.9s1.4-.5 1.9 0l3.2 3.2c.5.5.5 1.4 0 1.9-.3.3-.6.4-1 .4zM32.9 24.5c4.6 0 8.4 3.8 8.4 8.4 0 4.6-3.8 8.4-8.4 8.4-4.6 0-8.4-3.8-8.4-8.4 0-4.6 3.8-8.4 8.4-8.4m0-2.7c-6.1 0-11.1 5-11.1 11.1S26.8 44 32.9 44 44 39 44 32.9s-5-11.1-11.1-11.1z'/%3E%3C/g%3E%3C/svg%3E",
	cloudy: "data:image/svg+xml,%3Csvg id='weather-icon-cloudy' class='weather-icon weather-icon-white cloudy' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cstyle%3E.st0%7Bfill:%23FFFFFF;%7D%3C/style%3E%3Cpath class='st0' d='M49.7 50.2H16.8c-5.6 0-10.2-4.6-10.2-10.2 0-4.4 2.9-8.3 7-9.7V30c0-5.1 4.2-9.3 9.3-9.3 1.3 0 2.5.3 3.7.8 2.5-3.7 6.6-6 11.2-6 7.4 0 13.4 6 13.4 13.4 0 .8-.1 1.6-.2 2.4 4.7.6 8.3 4.6 8.3 9.4-.1 5.2-4.4 9.5-9.6 9.5zM22.9 23.4c-3.6 0-6.6 3-6.6 6.6 0 .3 0 .7.1 1.1l.2 1.3-1.3.2c-3.5.7-6.1 3.8-6.1 7.4 0 4.2 3.4 7.5 7.5 7.5h32.9c3.8 0 6.8-3.1 6.8-6.8 0-3.8-3.1-6.8-6.8-6.8h-.3l-2 .1.6-1.9c.3-1.1.5-2.2.5-3.3 0-5.9-4.8-10.7-10.7-10.7-4 0-7.6 2.2-9.5 5.7l-.7 1.3-1.2-.7c-1-.7-2.2-1-3.4-1z' id='cloudy'/%3E%3C/svg%3E",
	fog: "data:image/svg+xml,%3Csvg id='weather-icon-fog' class='weather-icon weather-icon-white fog' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cstyle%3E.st0%7Bfill:%23FFFFFF;%7D%3C/style%3E%3Cg id='fog'%3E%3Cpath class='st0' d='M41.7 38.5c-3.2 0-6.1-.9-8.7-2.7-7.2-5.1-13.2-5.3-19.6-.9-.5.3-1.1.2-1.4-.3-.3-.5-.2-1.1.3-1.4 7.1-4.9 14.1-4.6 21.9.9 6.2 4.4 13.3 1.9 18.2-1 .5-.3 1.1-.1 1.4.4.3.5.1 1.1-.4 1.4-4 2.4-8 3.6-11.7 3.6z'/%3E%3Cpath class='st0' d='M41.7 46.3c-3.2 0-6.1-.9-8.7-2.7-7.2-5.1-13.2-5.3-19.6-.9-.5.3-1.1.2-1.4-.3-.3-.5-.2-1.1.3-1.4 7.1-4.9 14.1-4.6 21.9.9 6.2 4.3 13.3 1.9 18.2-1 .5-.3 1.1-.1 1.4.4.3.5.1 1.1-.4 1.4-4 2.4-8 3.6-11.7 3.6zM41.7 30.8c-3.2 0-6.1-.9-8.7-2.7-7.2-5.1-13.2-5.3-19.6-.9-.5.3-1.1.2-1.4-.3-.3-.5-.2-1.1.3-1.4 7.1-4.9 14.1-4.6 21.9.9 6.2 4.4 13.3 1.9 18.2-1 .5-.3 1.1-.1 1.4.4.3.5.1 1.1-.4 1.4-4 2.4-8 3.6-11.7 3.6z'/%3E%3C/g%3E%3C/svg%3E",
	mostlycloudy: "data:image/svg+xml,%3Csvg id='weather-icon-mostlycloudy' class='weather-icon weather-icon-white mostlycloudy' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cstyle%3E.st0%7Bfill:%23F4A71D;%7D .st1%7Bfill:%23FFFFFF;%7D%3C/style%3E%3Cg id='mostlycloudy'%3E%3Cpath class='st0' d='M43.1 13.9c-.7 0-1.2-.6-1.2-1.2V9.2c0-.7.6-1.2 1.2-1.2.7 0 1.2.6 1.2 1.2v3.4c0 .7-.5 1.3-1.2 1.3zM57.6 25h-3.4c-.7 0-1.2-.5-1.2-1.2s.5-1.2 1.2-1.2h3.4c.7 0 1.2.5 1.2 1.2.1.7-.5 1.2-1.2 1.2zM51.3 17.1c-.3 0-.6-.1-.9-.4-.5-.5-.5-1.3 0-1.7l2.4-2.4c.5-.5 1.3-.5 1.7 0 .5.5.5 1.3 0 1.7l-2.4 2.4c-.1.3-.5.4-.8.4zM53.7 35.4c-.3 0-.6-.1-.9-.4l-2.4-2.4c-.5-.5-.5-1.3 0-1.7.5-.5 1.3-.5 1.7 0l2.4 2.4c.5.5.5 1.3 0 1.7-.1.3-.5.4-.8.4zM35.3 17.2c-.3 0-.6-.1-.9-.4L32 14.5c-.5-.5-.5-1.3 0-1.7.5-.5 1.3-.5 1.7 0l2.4 2.4c.5.5.5 1.3 0 1.7-.2.2-.5.3-.8.3z'/%3E%3Cpath class='st1' d='M45.6 57.8H16c-5.1 0-9.3-4.2-9.3-9.3 0-4 2.6-7.6 6.3-8.8v-.2c0-4.7 3.8-8.5 8.5-8.5 1.1 0 2.2.2 3.2.7 2.2-3.4 6-5.4 10.1-5.4 6.7 0 12.2 5.5 12.2 12.2 0 .7-.1 1.4-.2 2.1 4.2.6 7.5 4.2 7.5 8.6-.1 4.7-3.9 8.6-8.7 8.6zM21.4 33.7c-3.2 0-5.8 2.6-5.8 5.8 0 .3 0 .6.1 1l.2 1.3-1.3.2c-3.1.6-5.3 3.4-5.3 6.5 0 3.7 3 6.7 6.7 6.7h29.6c3.3 0 6-2.7 6-6s-2.7-6-6-6h-.3l-2 .1.6-1.9c.3-.9.5-1.9.5-2.9 0-5.3-4.3-9.5-9.5-9.5-3.5 0-6.8 2-8.4 5.1l-.7 1.3-1.2-.7c-1-.8-2.1-1-3.2-1z'/%3E%3Cpath class='st0' d='M44.6 16c-4.2-.8-8.2 2-8.9 6.2-.1.4-.1.7-.1 1.1-.1.5.3 1 .9 1.1 1.1.1 1-1 1.2-1.7.6-3.1 3.5-5.1 6.6-4.6 3.1.6 5.1 3.5 4.6 6.6-.1.7-.3 1.4-.7 2-.5.7-1.3 1.3-2 1.8-.6.4-.3 1.3.4 1.4.8.2 1.5-.4 2.1-1 .7-.6 1.3-1.5 1.7-2.4.2-.5.4-1 .5-1.5.7-4.3-2.1-8.3-6.3-9z'/%3E%3C/g%3E%3C/svg%3E",
	partlycloudy: "data:image/svg+xml,%3Csvg id='weather-icon-partlycloudy' class='weather-icon weather-icon-white partlycloudy' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cstyle%3E.st0%7Bfill:%23F4A71D;%7D .st1%7Bfill:%23FFFFFF;%7D%3C/style%3E%3Cg id='mostlysunny'%3E%3Cpath class='st0' d='M35.5 15.3c-.7 0-1.3-.6-1.3-1.3V9c0-.7.6-1.3 1.3-1.3.7 0 1.3.6 1.3 1.3v5c0 .7-.6 1.3-1.3 1.3zM19.2 31.6h-5c-.7 0-1.3-.6-1.3-1.3 0-.7.6-1.3 1.3-1.3h5c.7 0 1.3.6 1.3 1.3 0 .7-.6 1.3-1.3 1.3zM56.7 31.6h-5c-.7 0-1.3-.6-1.3-1.3 0-.7.6-1.3 1.3-1.3h5c.7 0 1.3.6 1.3 1.3 0 .7-.6 1.3-1.3 1.3zM47.5 20c-.3 0-.7-.1-.9-.4-.5-.5-.5-1.4 0-1.9l3.5-3.5c.5-.5 1.4-.5 1.9 0s.5 1.4 0 1.9l-3.5 3.5c-.3.2-.7.4-1 .4zM51 46.8c-.3 0-.7-.1-.9-.4l-3.5-3.5c-.5-.5-.5-1.4 0-1.9s1.3-.5 1.9 0l3.5 3.5c.5.5.5 1.4 0 1.9-.3.2-.7.4-1 .4zM24 20.2c-.3 0-.7-.1-.9-.4l-3.5-3.5c-.5-.5-.5-1.4 0-1.9s1.3-.5 1.9 0l3.5 3.5c.5.5.5 1.4 0 1.9-.3.3-.7.4-1 .4z'/%3E%3Cpath class='st1' d='M33.4 58.2h-20c-3.7 0-6.7-3-6.7-6.7 0-2.8 1.7-5.3 4.3-6.3.1-3.3 2.8-6 6.2-6 .7 0 1.4.1 2 .4 1.6-2.2 4.2-3.6 7-3.6 4.8 0 8.7 3.9 8.7 8.7 0 .4 0 .7-.1 1.1 2.8.6 5 3.1 5 6.2-.1 3.4-2.9 6.2-6.4 6.2zM17.1 41.9c-1.9 0-3.5 1.6-3.5 3.5 0 .2 0 .4.1.6l.2 1.3-1.3.3c-1.9.4-3.3 2.1-3.3 4 0 2.2 1.8 4.1 4.1 4.1h20c2 0 3.6-1.6 3.6-3.6s-1.6-3.6-3.6-3.6h-.2l-2 .1.6-1.9c.2-.6.3-1.2.3-1.9 0-3.3-2.7-6-6-6-2.2 0-4.3 1.2-5.3 3.2l-.7 1.3-1.2-.7c-.5-.5-1.2-.7-1.8-.7z'/%3E%3Cpath class='st0' d='M47.5 30.3c0-6.6-5.4-12-12-12s-12 5.4-12 12c0 .7.1 1.4.2 2 0 .8.7 1.4 1.4 1.3.4 0 1-.3 1.1-.7.2-.5.1-1 0-1.5-.1-.4-.1-.8-.1-1.1 0-5.2 4.2-9.4 9.4-9.4s9.3 4.2 9.3 9.4c0 .4-.1.8-.1 1.2-.1.4-.1.8-.2 1.2-.2.7-.5 1.5-.8 2.1-.4.7-.8 1.3-1.3 1.9-.5.6-1.1 1.1-1.7 1.4-.7.4-1.4.7-2.1 1-.3.1-.6.1-.9.3-.3.1-.5.4-.6.7-.1.2-.1.3-.1.5 0 .7.6 1.3 1.4 1.4 5.1-1.1 9.1-6.1 9.1-11.7z'/%3E%3C/g%3E%3C/svg%3E",
	rain: "data:image/svg+xml,%3Csvg id='weather-icon-rain' class='weather-icon weather-icon-white rain' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cstyle%3E.st0%7Bfill:%232885C7;%7D .st1%7Bfill:%23FFFFFF;%7D%3C/style%3E%3Cg id='rain'%3E%3Cpath class='st0' d='M25.5 59.3c-.2 0-.3 0-.5-.1-.7-.3-1-1.1-.7-1.7l9.3-21.9c.3-.7 1.1-1 1.7-.7.7.3 1 1.1.7 1.7l-9.3 21.9c-.2.5-.7.8-1.2.8zM34 53.5c-.2 0-.3 0-.5-.1-.7-.3-1-1.1-.7-1.7l6.6-16c.3-.7 1.1-1 1.7-.7.7.3 1 1.1.7 1.7l-6.6 16c-.2.5-.7.8-1.2.8zM21.9 53.5c-.2 0-.3 0-.5-.1-.7-.3-1-1.1-.7-1.7l6.6-16c.3-.7 1.1-1 1.7-.7.7.3 1 1.1.7 1.7l-6.6 16c-.2.5-.6.8-1.2.8z'/%3E%3Cpath class='st1' d='M50.9 22.4c.1-.8.2-1.6.2-2.4 0-7.4-6-13.4-13.4-13.4-4.5 0-8.7 2.3-11.2 6-1.2-.5-2.4-.8-3.7-.8-5.1 0-9.3 4.2-9.3 9.3v.3c-4.1 1.4-7 5.2-7 9.7 0 5.6 4.6 10.2 10.2 10.2h5c1.6 0 1.5-2.7 0-2.7h-5c-4.2 0-7.5-3.4-7.5-7.5 0-3.6 2.5-6.7 6.1-7.4l1.3-.3-.2-1.3c-.1-.4-.1-.7-.1-1.1 0-3.6 3-6.6 6.6-6.6 1.2 0 2.4.3 3.5 1l1.2.7.7-1.3c1.9-3.5 5.5-5.7 9.5-5.7 5.9 0 10.7 4.8 10.7 10.7 0 1.1-.2 2.2-.5 3.3l-.6 1.9 2.1-.1h.3c3.8 0 6.8 3.1 6.8 6.8 0 3.8-3.1 6.8-6.8 6.8h-5.7c-1.7 0-2 2.7 0 2.7h5.7c5.2 0 9.5-4.3 9.5-9.5-.1-4.7-3.7-8.7-8.4-9.3z'/%3E%3C/g%3E%3C/svg%3E",
	sleet: "data:image/svg+xml,%3Csvg id='weather-icon-sleet' class='weather-icon weather-icon-white sleet' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cstyle%3E.st0%7Bfill:%2372B8D4;%7D .st1%7Bfill:%23FFFFFF;%7D%3C/style%3E%3Cg id='sleet'%3E%3Cpath class='st0' d='M22.3 57.4l-2.8.9-.9-2.7 2.8-.9zM22.6 52.7c-.1 0-.3 0-.4-.1-.6-.2-.9-.9-.7-1.6l5-12.3c.2-.6.9-.9 1.6-.7.6.3.9.9.6 1.6l-5 12.3c-.2.5-.7.8-1.1.8zM24.61 55.844l2.752-.918.918 2.75-2.75.92zM28.6 53c-.2 0-.3 0-.5-.1-.6-.2-.9-.9-.6-1.6l5-12.3c.2-.6.9-.9 1.6-.6.6.2.9.9.7 1.6l-5 12.3c-.3.4-.7.7-1.2.7zM30.71 55.828l2.75-.918.92 2.75-2.752.92zM34.6 53c-.1 0-.3 0-.5-.1-.6-.2-.9-.9-.6-1.6l5-12.3c.2-.6.9-.9 1.6-.6.6.2.9.9.6 1.6l-5 12.3c-.2.4-.6.7-1.1.7z'/%3E%3Cpath class='st1' d='M50.9 24.2c.1-.8.2-1.6.2-2.4 0-7.4-6-13.4-13.4-13.4-4.5 0-8.7 2.3-11.2 6-1.2-.5-2.4-.8-3.6-.8-5.1 0-9.3 4.2-9.3 9.3v.3c-4.1 1.4-7 5.2-7 9.7 0 5.6 4.6 10.2 10.2 10.2h5c1.6 0 1.5-2.7 0-2.7h-5c-4.2 0-7.5-3.4-7.5-7.5 0-3.6 2.5-6.7 6.1-7.4l1.3-.3-.3-1.2c-.1-.4-.1-.8-.1-1.1 0-3.6 3-6.6 6.6-6.6 1.2 0 2.4.3 3.5 1l1.2.7.7-1.3c1.9-3.5 5.5-5.7 9.5-5.7 5.9 0 10.7 4.8 10.7 10.7 0 1.1-.2 2.2-.5 3.3l-.6 1.9 2.1-.1h.3c3.8 0 6.8 3.1 6.8 6.8 0 3.8-3.1 6.8-6.8 6.8h-5.7c-1.7 0-2 2.7 0 2.7h5.7c5.2 0 9.5-4.3 9.5-9.5-.1-4.8-3.8-8.8-8.4-9.4z'/%3E%3C/g%3E%3C/svg%3E",
	snow: "data:image/svg+xml,%3Csvg id='weather-icon-snow' class='weather-icon weather-icon-white snow' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cstyle%3E.st0%7Bfill:%2372B8D4;%7D%3C/style%3E%3Cpath class='st0' d='M51.6 32h-5.2l2.2-2.2c.4-.4.4-1 0-1.4-.4-.4-1-.4-1.4 0L43.6 32h-8.3l5.9-5.9h5.1c.5 0 1-.4 1-1 0-.5-.4-1-1-1h-3.1l3.7-3.7c.4-.4.4-1 0-1.4-.4-.4-1-.4-1.4 0l-3.7 3.7v-3.1c0-.5-.4-1-1-1-.5 0-1 .4-1 1v5.1l-5.9 5.9v-8.3l3.6-3.6c.4-.4.4-1 0-1.4-.4-.4-1-.4-1.4 0l-2.2 2.2v-5.2c0-.5-.4-1-1-1-.5 0-1 .4-1 1v5.2l-2.2-2.2c-.4-.4-1-.4-1.4 0-.4.4-.4 1 0 1.4l3.6 3.6v8.3L26 24.7v-5.1c0-.5-.4-1-1-1-.5 0-1 .4-1 1v3.1L20.3 19c-.4-.4-1-.4-1.4 0-.4.4-.4 1 0 1.4l3.7 3.7h-3.1c-.5 0-1 .4-1 1 0 .5.4 1 1 1h5.1l5.9 5.9h-8.3l-3.6-3.6c-.4-.4-1-.4-1.4 0-.4.4-.4 1 0 1.4l2.2 2.2h-5.2c-.5 0-1 .4-1 1 0 .5.4 1 1 1h5.2l-2.2 2.2c-.4.4-.4 1 0 1.4.2.2.4.3.7.3.2 0 .5-.1.7-.3l3.6-3.6h8.3l-5.9 5.9h-5.1c-.5 0-1 .4-1 1 0 .5.4 1 1 1h3.1L19 45.4c-.4.4-.4 1 0 1.4.2.2.4.3.7.3.2 0 .5-.1.7-.3l3.7-3.7v3.1c0 .5.4 1 1 1 .5 0 1-.4 1-1v-5.1l5.9-5.9v8.3l-3.6 3.6c-.4.4-.4 1 0 1.4.2.2.4.3.7.3.3 0 .5-.1.7-.3l2.2-2.2v5.2c0 .5.4 1 1 1 .5 0 1-.4 1-1v-5.2l2.2 2.2c.2.2.4.3.7.3.3 0 .5-.1.7-.3.4-.4.4-1 0-1.4L34 43.5v-8.3l5.9 5.9v5.1c0 .5.4 1 1 1 .5 0 1-.4 1-1v-3.1l3.7 3.7c.2.2.4.3.7.3.3 0 .5-.1.7-.3.4-.4.4-1 0-1.4l-3.7-3.7h3.1c.5 0 1-.4 1-1 0-.5-.4-1-1-1h-5.1l-5.9-5.9h8.3l3.6 3.6c.2.2.4.3.7.3.3 0 .5-.1.7-.3.4-.4.4-1 0-1.4l-2.2-2.2h5.2c.5 0 1-.4 1-1-.2-.4-.6-.8-1.1-.8z' id='snow'/%3E%3C/svg%3E",
	tstorms: "data:image/svg+xml,%3Csvg id='weather-icon-tstorms' class='weather-icon weather-icon-white tstorms' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cstyle%3E.st0%7Bfill:%232885C7;%7D .st1%7Bfill:%23F4A71D;%7D .st2%7Bfill:%23FFFFFF;%7D%3C/style%3E%3Cg id='tstorms'%3E%3Cpath class='st0' d='M19.7 53c-.2 0-.4 0-.6-.1-.7-.3-.9-1.1-.6-1.8l2.8-5.8c.3-.7 1.1-.9 1.8-.6.7.3.9 1.1.6 1.8l-2.8 5.8c-.3.4-.7.7-1.2.7zM13.1 53c-.2 0-.4 0-.6-.1-.7-.3-.9-1.1-.6-1.8l2.8-5.8c.3-.7 1.1-.9 1.8-.6.7.3.9 1.1.6 1.8l-2.8 5.8c-.2.4-.7.7-1.2.7zM46.8 53c-.2 0-.4 0-.6-.1-.7-.3-.9-1.1-.6-1.8l2.8-5.8c.3-.7 1.1-.9 1.8-.6.7.3.9 1.1.6 1.8L48 52.3c-.2.4-.7.7-1.2.7zM40.2 53c-.2 0-.4 0-.6-.1-.7-.3-.9-1.1-.6-1.8l2.8-5.8c.3-.7 1.1-.9 1.8-.6.7.3.9 1.1.6 1.8l-2.8 5.8c-.2.4-.7.7-1.2.7z'/%3E%3Cpath class='st1' d='M27.7 59.3c-.2 0-.5-.1-.7-.2-.6-.4-.8-1.2-.4-1.8l7.9-13.1h-8.3L35.5 31c.4-.6 1.2-.7 1.8-.3.6.4.7 1.3.3 1.9l-6.4 9.1h7.9L28.8 58.6c-.2.4-.7.7-1.1.7z'/%3E%3Cpath class='st2' d='M50.9 22.3c.1-.8.2-1.6.2-2.4 0-7.4-6-13.4-13.4-13.4-4.5 0-8.7 2.3-11.2 6-1.1-.5-2.4-.8-3.6-.8-5.1 0-9.3 4.2-9.3 9.3v.3c-4.1 1.4-7 5.2-7 9.7 0 5.6 4.6 10.2 10.2 10.2h5c1.6 0 1.5-2.6 0-2.6h-5c-4.2 0-7.5-3.4-7.5-7.5 0-3.6 2.5-6.7 6.1-7.4l1.3-.2-.2-1.3c-.1-.4-.1-.8-.1-1.1 0-3.6 3-6.6 6.6-6.6 1.2 0 2.4.3 3.5 1l1.2.7.7-1.3c1.9-3.5 5.5-5.7 9.5-5.7 5.9 0 10.7 4.8 10.7 10.7 0 1.1-.2 2.2-.5 3.3l-.8 1.8 2.1-.1h.3c3.8 0 6.8 3.1 6.8 6.8 0 3.8-3.1 6.8-6.8 6.8H44c-1.7 0-2 2.6 0 2.6h5.7c5.2 0 9.5-4.3 9.5-9.5 0-4.7-3.7-8.7-8.3-9.3z'/%3E%3C/g%3E%3C/svg%3E",
	unknown: "data:image/svg+xml,%3Csvg id='weather-icon-unknown' class='weather-icon weather-icon-white unknown' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cstyle%3E.st0%7Bfill:%23FFFFFF;%7D%3C/style%3E%3Cg id='unknown'%3E%3Cpath class='st0' d='M49.7 50H16.8c-5.6 0-10.2-4.6-10.2-10.2 0-4.4 2.9-8.3 7-9.7v-.3c0-5.1 4.2-9.3 9.3-9.3 1.3 0 2.5.3 3.6.8 2.5-3.7 6.6-6 11.2-6 7.4 0 13.4 6 13.4 13.4 0 .8-.1 1.6-.2 2.4 4.7.6 8.3 4.6 8.3 9.4 0 5.2-4.3 9.5-9.5 9.5zM22.9 23.2c-3.6 0-6.6 3-6.6 6.6 0 .3 0 .7.1 1.1l.2 1.3-1.3.2c-3.5.7-6.1 3.8-6.1 7.4 0 4.2 3.4 7.5 7.5 7.5h32.9c3.8 0 6.8-3.1 6.8-6.8 0-3.8-3.1-6.8-6.8-6.8h-.3l-2 .1.6-1.9c.3-1.1.5-2.2.5-3.3 0-5.9-4.8-10.7-10.7-10.7-4 0-7.6 2.2-9.5 5.7l-.7 1.2-1.2-.7c-1-.6-2.2-.9-3.4-.9z'/%3E%3Cpath class='st0' d='M33.9 39.5c-.7 0-1.3-.6-1.3-1.3 0-1.9.1-3.2 1.6-4.8l.9-.9c1.2-1.2 1.9-2 1.8-3.1-.1-1.2-.7-1.9-2-2.2-1-.3-2.3.1-3 .9-.4.4-.6 1.1-.6 1.8.1.7-.5 1.4-1.2 1.4s-1.4-.5-1.4-1.2c-.1-1.3.4-2.8 1.3-3.7 1.4-1.5 3.7-2.2 5.7-1.7 2.3.6 3.8 2.4 3.9 4.7.1 2.3-1.4 3.8-2.6 5l-.8.8c-.8.9-.9 1.5-.9 3.1-.1.6-.7 1.2-1.4 1.2z'/%3E%3Cellipse class='st0' cx='33.9' cy='43.3' rx='1.4' ry='1.4'/%3E%3Cpath class='st0' d='M33.9 45.2c-1 0-1.9-.8-1.9-1.9 0-1 .8-1.9 1.9-1.9 1 0 1.9.9 1.9 1.9 0 1-.8 1.9-1.9 1.9zm0-2.8c-.5 0-.8.4-.8.8 0 .5.4.8.8.8.5 0 .8-.4.8-.8.1-.4-.3-.8-.8-.8z'/%3E%3C/g%3E%3C/svg%3E",
	"night-clear": "data:image/svg+xml,%3C%3Fxml version='1.0' encoding='utf-8'%3F%3E%3C!-- Generator: Adobe Illustrator 21.1.0, SVG Export Plug-In . SVG Version: 6.00 Build 0) --%3E%3Csvg version='1.1' id='Layer_4' xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' x='0px' y='0px' viewBox='0 0 64 64' style='enable-background:new 0 0 64 64;' xml:space='preserve'%3E%3Cstyle type='text/css'%3E .st0%7Bfill:%2372B8D4;%7D%0A%3C/style%3E%3Cpath class='st0' d='M50.5,35.1C39,35.1,26.3,26,32.1,11.2l0,0c-12.4-0.1-20.9,10-20.9,20.8c0,11.5,9.3,20.9,20.9,20.9 c10.5,0,19.2-7.6,20.7-17.7C52.8,35.1,51.3,35.1,50.5,35.1z M32.4,49.8c-9.9,0-17.9-8-17.9-17.9c0-8.2,5.8-15.1,13.3-17.3l0,0.1 c-1.8,12.5,7.1,23,20.7,24.2l0,0C45,45.7,40.2,49.5,32.4,49.8z'/%3E%3C/svg%3E%0A"
}, pt = {
	"clear-night": "night-clear",
	cloudy: "cloudy",
	exceptional: "unknown",
	fog: "fog",
	hail: "sleet",
	lightning: "tstorms",
	"lightning-rainy": "tstorms",
	partlycloudy: "partlycloudy",
	pouring: "rain",
	rainy: "rain",
	snowy: "snow",
	"snowy-rainy": "sleet",
	sunny: "clear",
	windy: "mostlycloudy",
	"windy-variant": "mostlycloudy"
};
function mt(e) {
	return e && pt[e] || "unknown";
}
function ht(e) {
	return !!((e.attributes.supported_features ?? 0) & 1);
}
function gt(e) {
	return e === void 0 ? "--" : String(Math.round(e));
}
function _t(e) {
	return e === void 0 ? "--" : String(Math.round(e)).padStart(2, "0");
}
function vt(e, t, n = /* @__PURE__ */ new Date()) {
	let r = new Date(n);
	r.setHours(0, 0, 0, 0);
	let i = e.filter((e) => {
		let t = new Date(e.datetime).getTime();
		return !Number.isNaN(t) && t >= r.getTime();
	});
	return {
		today: i[0],
		upcoming: i.slice(1, 1 + Math.max(t, 0))
	};
}
// src/cards/weather/weather-card.ts
var yt = 3, bt = class extends N {
	constructor(...e) {
		super(...e), this._forecast = [];
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			_config: { state: !0 },
			_forecast: { state: !0 }
		};
	}
	static getStubConfig(e) {
		return { entity: Object.keys(e?.states ?? {}).find((e) => e.startsWith("weather.")) ?? "" };
	}
	static async getConfigElement() {
		return document.createElement("smart-mirror-weather-editor");
	}
	setConfig(e) {
		if (!e.entity) throw Error("entity is required");
		this._config = e;
	}
	getCardSize() {
		return 3;
	}
	connectedCallback() {
		super.connectedCallback(), this.subscribe();
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this.unsubscribe();
	}
	updated(e) {
		(e.has("hass") || e.has("_config")) && this.subscribe();
	}
	entity() {
		return this._config ? this.hass?.states[this._config.entity] : void 0;
	}
	subscribe() {
		let e = this.entity(), t = this._config?.entity;
		this.isConnected && this.hass && e && t && this._subscribedTo !== t && (this.unsubscribe(), this._subscribedTo = t, ht(e) ? this._unsubscribe = this.hass.connection.subscribeMessage((e) => this._forecast = e.forecast ?? [], {
			type: "weather/subscribe_forecast",
			forecast_type: "daily",
			entity_id: t
		}) : this._forecast = e.attributes.forecast ?? []);
	}
	unsubscribe() {
		this._unsubscribe?.then((e) => e()).catch(() => void 0), this._unsubscribe = void 0, this._subscribedTo = void 0;
	}
	dayName(e) {
		return new Date(e.datetime).toLocaleDateString(this.hass?.locale?.language, { weekday: "long" });
	}
	render() {
		let e = this._config, t = this.entity();
		if (!e) return O;
		if (!t) return T`<div class="error">Entity not found: ${e.entity}</div>`;
		let { today: n, upcoming: r } = vt(this._forecast, e.forecast_days ?? yt), i = t.attributes.temperature_unit ?? "", a = t.attributes.precipitation_unit ?? "mm", o = e.show_details ?? !0;
		return T`
      <div class="weather">
        <div class="current">
          <img class="icon" src=${ft[mt(t.state)]} alt=${t.state} />
          <span class="temp">${_t(t.attributes.temperature)}<sup>&deg;</sup></span>
          ${o && n ? T`<span class="info">
                <div><span class="type">Max:</span> ${gt(n.temperature)}<span class="unit">${i}</span></div>
                <div><span class="type">Min:</span> ${gt(n.templow)}<span class="unit">${i}</span></div>
                <div>
                  <span class="type">Rain:</span> ${Math.round(n.precipitation ?? 0)}<span class="unit">${a}</span>
                </div>
              </span>` : O}
        </div>
        ${r.length ? T`<div class="forecast">
              ${r.map((e) => T`<span>
                  <div class="day">${this.dayName(e)}</div>
                  <img class="icon" src=${ft[mt(e.condition)]} alt=${e.condition ?? ""} />
                  <div class="temp-range">
                    ${gt(e.temperature)}<sup>&deg;</sup> - ${gt(e.templow)}<sup>&deg;</sup>
                  </div>
                </span>`)}
            </div>` : O}
      </div>
    `;
	}
	static {
		this.styles = o`
    :host {
      display: block;
      color: #ccc;
      font-size: 22px;
      line-height: 30px;
      font-weight: 300;
      font-family: var(--smart-mirror-date-font, 'Roboto Condensed', 'Arial Narrow', Roboto, sans-serif);
    }

    .icon {
      width: 80px;
      height: 80px;
      vertical-align: middle;
    }

    .temp {
      color: #fff;
      font-family: var(--smart-mirror-time-font, Roboto, 'Helvetica Neue', Arial, sans-serif);
      font-size: 95px;
      line-height: 95px;
      margin-right: 10px;
      vertical-align: middle;
    }

    .temp sup {
      font-size: 30px;
      font-weight: 400;
      line-height: 30px;
      position: relative;
      top: -15px;
    }

    .info {
      display: inline-block;
      text-align: left;
      vertical-align: middle;
    }

    .info .type {
      display: inline-block;
      font-weight: 400;
      text-transform: uppercase;
      width: 60px;
    }

    .weather {
      display: flex;
      flex-direction: column;
    }

    .forecast {
      display: flex;
      justify-content: space-between;
      margin-top: 10px;
    }

    .forecast > span {
      margin: 0 15px;
      text-align: center;
    }

    .forecast .icon {
      width: 60px;
      height: 60px;
    }

    .day,
    .temp-range {
      font-size: 20px;
      line-height: 25px;
    }

    .error {
      color: #f55;
    }
  `;
	}
};
customElements.get("smart-mirror-weather") || customElements.define("smart-mirror-weather", bt), window.customCards = window.customCards || [], window.customCards.push({
	type: "smart-mirror-weather",
	name: "Smart Mirror Weather",
	description: "Current weather and a daily forecast from a Home Assistant weather entity, for smart mirrors.",
	preview: !0
});
// src/cards/calendar/calendar-editor.ts
var xt = [
	{
		name: "entities",
		required: !0,
		selector: { entity: {
			domain: "calendar",
			multiple: !0
		} }
	},
	{
		name: "max_days",
		selector: { number: {
			min: 1,
			max: 31,
			mode: "box"
		} }
	},
	{
		name: "max_events",
		selector: { number: {
			min: 1,
			max: 100,
			mode: "box"
		} }
	}
], St = {
	entities: "Calendars",
	max_days: "Days to show",
	max_events: "Maximum events"
}, Ct = class extends N {
	static {
		this.properties = {
			hass: { attribute: !1 },
			_config: { state: !0 }
		};
	}
	setConfig(e) {
		this._config = e;
	}
	changed(e) {
		this.dispatchEvent(new CustomEvent("config-changed", {
			detail: { config: e.detail.value },
			bubbles: !0,
			composed: !0
		}));
	}
	render() {
		let e = {
			max_days: 5,
			max_events: 20,
			...this._config
		};
		return T`<ha-form
      .hass=${this.hass}
      .data=${e}
      .schema=${xt}
      .computeLabel=${(e) => St[e.name] ?? e.name}
      @value-changed=${this.changed}
    ></ha-form>`;
	}
};
customElements.get("smart-mirror-calendar-editor") || customElements.define("smart-mirror-calendar-editor", Ct);
// src/cards/calendar/events.ts
function wt(e) {
	let t = typeof e == "string" ? e : e.dateTime ?? e.date ?? "", n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
	return n ? {
		date: new Date(Number(n[1]), Number(n[2]) - 1, Number(n[3])),
		isAllDay: !0
	} : {
		date: new Date(t),
		isAllDay: !1
	};
}
function Tt(e) {
	return new Date(e.getFullYear(), e.getMonth(), e.getDate()).getTime();
}
function Et(e, t) {
	let n = Tt(t);
	return e.map((e) => {
		let t = wt(e.start);
		return {
			title: e.summary ?? "",
			start: t.date,
			isAllDay: t.isAllDay,
			isToday: Tt(t.date) <= n
		};
	}).filter((e) => !Number.isNaN(e.start.getTime()));
}
function Dt(e, t) {
	let n = [...e].sort((e, t) => e.start.getTime() - t.start.getTime());
	return t > 0 ? n.slice(0, t) : n;
}
// src/cards/calendar/calendar-card.ts
var Ot = 5, kt = 20, At = 18e5, jt = 6e4, Mt = 864e5, Nt = class extends N {
	constructor(...e) {
		super(...e), this._events = [], this._now = /* @__PURE__ */ new Date();
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			_config: { state: !0 },
			_events: { state: !0 },
			_now: { state: !0 }
		};
	}
	static getStubConfig(e) {
		let t = Object.keys(e?.states ?? {}).find((e) => e.startsWith("calendar."));
		return { entities: t ? [t] : [] };
	}
	static async getConfigElement() {
		return document.createElement("smart-mirror-calendar-editor");
	}
	setConfig(e) {
		let t = typeof e.entities == "string" ? [e.entities] : e.entities;
		if (!t?.length) throw Error("entities is required");
		this._config = {
			...e,
			entities: t
		}, this._loadedKey = void 0;
	}
	getCardSize() {
		return 4;
	}
	connectedCallback() {
		super.connectedCallback(), this._refreshTimer = window.setInterval(() => this.load(!0), At), this._renderTimer = window.setInterval(() => this._now = /* @__PURE__ */ new Date(), jt), this.load();
	}
	disconnectedCallback() {
		super.disconnectedCallback(), window.clearInterval(this._refreshTimer), window.clearInterval(this._renderTimer);
	}
	updated(e) {
		(e.has("hass") || e.has("_config")) && this.load();
	}
	async load(e = !1) {
		let t = this._config;
		if (!this.isConnected || !this.hass || !t) return;
		let n = t.entities.join(",") + `|${t.max_days ?? Ot}`;
		if (!e && this._loadedKey === n) return;
		this._loadedKey = n;
		let r = /* @__PURE__ */ new Date(), i = new Date(r.getFullYear(), r.getMonth(), r.getDate()), a = new Date(i.getTime() + ((t.max_days ?? Ot) + 1) * Mt), o = `?start=${encodeURIComponent(i.toISOString())}&end=${encodeURIComponent(a.toISOString())}`;
		try {
			let e = await Promise.all(t.entities.map((e) => this.hass.callApi("GET", `calendars/${e}${o}`)));
			this._events = e.flat();
		} catch {
			this._loadedKey = void 0;
		}
	}
	dateLabel(e) {
		let t = this.hass?.locale?.language, n = e.start.toLocaleDateString(t, {
			day: "numeric",
			month: "short"
		});
		return e.isAllDay ? n : `${n} ${e.start.toLocaleTimeString(t, {
			hour: "2-digit",
			minute: "2-digit",
			hourCycle: "h23"
		})}`;
	}
	render() {
		let e = this._config;
		if (!e) return O;
		let t = Dt(Et(this._events, this._now), e.max_events ?? kt);
		if (!t.length) return T`<div class="empty">No upcoming events</div>`;
		let n = this.hass?.locale?.language;
		return T`<table>
      ${t.map((e) => T`<tr class=${e.isToday ? "today" : ""}>
          <td class="dow">${e.start.toLocaleDateString(n, { weekday: "short" })}</td>
          <td class="date">${this.dateLabel(e)}</td>
          <td class="sep">|</td>
          <td class="title">${e.title}</td>
        </tr>`)}
    </table>`;
	}
	static {
		this.styles = o`
    :host {
      display: block;
      text-align: left;
      font-size: 20px;
      line-height: 24px;
      font-family: var(--smart-mirror-date-font, 'Roboto Condensed', 'Arial Narrow', Roboto, sans-serif);
    }

    table {
      border-collapse: separate;
      border-spacing: 0 8px;
    }

    td {
      padding: 0;
      white-space: nowrap;
    }

    .dow {
      color: #888;
      font-size: 14px;
      padding-right: 6px;
    }

    .today .dow {
      font-size: 20px;
    }

    .date {
      color: #fff;
    }

    .sep {
      color: #ccc;
      padding: 0 8px;
    }

    .title {
      color: #ccc;
      white-space: normal;
    }

    .empty {
      color: #888;
      font-size: 18px;
    }
  `;
	}
};
customElements.get("smart-mirror-calendar") || customElements.define("smart-mirror-calendar", Nt), window.customCards = window.customCards || [], window.customCards.push({
	type: "smart-mirror-calendar",
	name: "Smart Mirror Calendar",
	description: "Upcoming events from Home Assistant calendars, for smart mirrors.",
	preview: !0
});
// src/cards/gauge/editor.ts
var Pt = (e) => ({
	name: e,
	selector: { entity: {} }
}), I = (e, t = {}) => ({
	name: e,
	selector: { number: {
		mode: "box",
		step: "any",
		...t
	} }
}), L = (e) => ({
	name: e,
	selector: { text: { type: "color" } }
}), R = (e) => ({
	name: e,
	selector: { text: {} }
}), Ft = [{
	type: "grid",
	name: "",
	schema: [
		I("radius"),
		I("width"),
		I("gap", {
			min: 0,
			max: 359
		}),
		I("rotation"),
		I("spacing"),
		L("color")
	]
}], It = [
	Pt("entity"),
	R("attribute"),
	{
		type: "grid",
		name: "",
		schema: [
			I("min"),
			I("max"),
			{
				name: "origin_mode",
				selector: { select: {
					mode: "dropdown",
					options: [
						{
							value: "min",
							label: "Minimum"
						},
						{
							value: "centre",
							label: "Centre"
						},
						{
							value: "value",
							label: "Value"
						}
					]
				} }
			},
			I("origin_value"),
			{
				name: "reverse",
				selector: { boolean: {} }
			},
			I("width"),
			L("color")
		]
	}
], Lt = [
	Pt("entity"),
	R("attribute"),
	{
		type: "grid",
		name: "",
		schema: [
			I("min"),
			I("max"),
			I("padding"),
			I("width"),
			L("color"),
			{
				name: "reverse",
				selector: { boolean: {} }
			}
		]
	}
], Rt = [
	Pt("entity"),
	R("attribute"),
	{
		type: "grid",
		name: "",
		schema: [
			I("scale"),
			I("decimals", {
				min: 0,
				max: 6,
				step: 1
			}),
			R("unit"),
			L("color")
		]
	}
], zt = {
	entity: "Entity",
	attribute: "Attribute",
	radius: "Radius",
	width: "Width",
	gap: "Gap (degrees)",
	rotation: "Rotation (degrees)",
	spacing: "Bar spacing",
	color: "Colour",
	min: "Minimum",
	max: "Maximum",
	origin_mode: "Origin",
	origin_value: "Origin value",
	reverse: "Reverse",
	padding: "Padding (degrees)",
	scale: "Scale",
	decimals: "Decimals",
	unit: "Unit"
};
function Bt(e) {
	let t = e.origin, n = { ...e };
	return delete n.origin, typeof t == "number" ? (n.origin_mode = "value", n.origin_value = t) : n.origin_mode = t === "centre" || t === "center" ? "centre" : "min", n;
}
function Vt(e) {
	let t = { ...e }, n = t.origin_mode;
	return delete t.origin_mode, delete t.origin_value, n === "value" ? t.origin = e.origin_value ?? 0 : n === "centre" && (t.origin = "centre"), t;
}
var Ht = class extends N {
	constructor(...e) {
		super(...e), this._config = {}, this._label = (e) => zt[e.name] ?? e.name;
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			_config: { state: !0 }
		};
	}
	setConfig(e) {
		this._config = e;
	}
	_fire(e) {
		this._config = e, this.dispatchEvent(new CustomEvent("config-changed", {
			detail: { config: e },
			bubbles: !0,
			composed: !0
		}));
	}
	_section(e, t, n, r = this._config[e] ?? {}) {
		return T`
      <ha-expansion-panel outlined .header=${n}>
        <ha-form
          .hass=${this.hass}
          .data=${r}
          .schema=${t}
          .computeLabel=${this._label}
          @value-changed=${(t) => this._fire({
			...this._config,
			[e]: this._prune(t.detail.value)
		})}
        ></ha-form>
      </ha-expansion-panel>
    `;
	}
	_prune(e) {
		return Object.fromEntries(Object.entries(e).filter(([, e]) => e !== void 0 && e !== ""));
	}
	_setBar(e, t) {
		let n = [...this._config.bars ?? []];
		n[e] = this._prune(Vt(t)), this._fire({
			...this._config,
			bars: n
		});
	}
	_removeBar(e) {
		let t = (this._config.bars ?? []).filter((t, n) => n !== e);
		this._fire({
			...this._config,
			bars: t
		});
	}
	_moveBar(e, t) {
		let n = [...this._config.bars ?? []], r = e + t;
		r < 0 || r >= n.length || ([n[e], n[r]] = [n[r], n[e]], this._fire({
			...this._config,
			bars: n
		}));
	}
	_addBar() {
		this._fire({
			...this._config,
			bars: [...this._config.bars ?? [], {
				entity: "",
				min: 0,
				max: 100
			}]
		});
	}
	_toggleSecondary(e) {
		let t = { ...this._config };
		e.detail.value ? t.secondary = {
			entity: "",
			min: 0,
			max: 100,
			padding: 10
		} : delete t.secondary, this._fire(t);
	}
	render() {
		if (!this.hass) return O;
		let e = this._config.bars ?? [];
		return T`
      ${this._section("gauge", Ft, "Gauge")}
      <ha-expansion-panel outlined .header=${"Bars"}>
        ${e.map((e, t) => T`
            <div class="bar">
              <div class="bar-header">
                <span>Bar ${t + 1}</span>
                <span>
                  <ha-icon-button .label=${"Move up"} @click=${() => this._moveBar(t, -1)}>
                    <ha-icon icon="mdi:arrow-up"></ha-icon>
                  </ha-icon-button>
                  <ha-icon-button .label=${"Move down"} @click=${() => this._moveBar(t, 1)}>
                    <ha-icon icon="mdi:arrow-down"></ha-icon>
                  </ha-icon-button>
                  <ha-icon-button .label=${"Remove"} @click=${() => this._removeBar(t)}>
                    <ha-icon icon="mdi:delete"></ha-icon>
                  </ha-icon-button>
                </span>
              </div>
              <ha-form
                .hass=${this.hass}
                .data=${Bt(e)}
                .schema=${It}
                .computeLabel=${this._label}
                @value-changed=${(e) => this._setBar(t, e.detail.value)}
              ></ha-form>
            </div>
          `)}
        <mwc-button @click=${this._addBar}>Add bar</mwc-button>
      </ha-expansion-panel>
      <ha-formfield .label=${"Secondary bar"}>
        <ha-switch .checked=${this._config.secondary !== void 0} @change=${(e) => this._toggleSecondary(new CustomEvent("x", { detail: { value: e.target.checked } }))}></ha-switch>
      </ha-formfield>
      ${this._config.secondary ? this._section("secondary", Lt, "Secondary bar") : O}
      ${this._section("center", Rt, "Centre display")}
      <p class="hint">
        Colour rules, indicators, the secondary icon and label, and centre segments are edited in the code editor.
      </p>
    `;
	}
	static {
		this.styles = o`
    ha-expansion-panel {
      display: block;
      margin-bottom: 8px;
    }
    .bar {
      border-bottom: 1px solid var(--divider-color);
      padding: 8px 0;
    }
    .bar-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .hint {
      color: var(--secondary-text-color);
      font-size: 0.9em;
    }
  `;
	}
};
customElements.get("smart-mirror-gauge-editor") || customElements.define("smart-mirror-gauge-editor", Ht);
var z = (e) => Math.round(e * 1e3) / 1e3;
function Ut(e) {
	return e * Math.PI / 180;
}
function B(e, t, n, r) {
	let i = Ut(r);
	return {
		x: e + n * Math.cos(i),
		y: t + n * Math.sin(i)
	};
}
function Wt(e) {
	return e.arc ? e.arc : {
		start: 90 + e.gap / 2 + e.rotation,
		sweep: 360 - e.gap
	};
}
function Gt(e) {
	let t = Math.sign(e.sweep) || 1, n = 360 - Math.abs(e.sweep);
	return e.start - n / 2 * t;
}
function Kt(e, t) {
	let n = Math.sign(e.sweep) || 1, r = 360 - Math.abs(e.sweep) - 2 * t;
	return r < 5 ? null : {
		start: e.start - n * t,
		sweep: -n * r
	};
}
function qt(e, t, n, r) {
	let i = (e - t) / (n - t);
	return r ? Math.min(1, Math.max(0, i)) : i;
}
function Jt(e, t, n) {
	let r = n ? 1 - t : t;
	return e.start + e.sweep * r;
}
function Yt(e, t, n) {
	return e === "min" ? 0 : e === "centre" ? .5 : qt(e, t, n, !0);
}
function Xt(e, t, n) {
	let r = Jt(e, Yt(t.origin, t.min, t.max), t.reverse), i = Jt(e, qt(n, t.min, t.max, t.clamp), t.reverse);
	return {
		start: r,
		sweep: Math.max(-360, Math.min(360, i - r))
	};
}
function Zt(e, t, n, r, i) {
	if (Math.abs(i) < .01) return "";
	let a = +(i > 0), o = B(e, t, n, r);
	if (Math.abs(i) >= 359.99) {
		let s = B(e, t, n, r + i / 2), c = B(e, t, n, r + i);
		return `M ${z(o.x)} ${z(o.y)} A ${n} ${n} 0 1 ${a} ${z(s.x)} ${z(s.y)} A ${n} ${n} 0 1 ${a} ${z(c.x)} ${z(c.y)}`;
	}
	let s = B(e, t, n, r + i), c = +(Math.abs(i) > 180);
	return `M ${z(o.x)} ${z(o.y)} A ${n} ${n} 0 ${c} ${a} ${z(s.x)} ${z(s.y)}`;
}
// src/cards/gauge/config.ts
var V = class extends Error {};
function H(e, t) {
	if (e == null) return {};
	if (typeof e != "object" || Array.isArray(e)) throw new V(`${t} must be an object`);
	return e;
}
function U(e, t) {
	if (e == null) return [];
	if (!Array.isArray(e)) throw new V(`${t} must be a list`);
	return e.map((e, n) => H(e, `${t}[${n}]`));
}
function W(e, t, n) {
	if (e == null || e === "") return t;
	let r = Number(e);
	if (!Number.isFinite(r)) throw new V(`${n} must be a number`);
	return r;
}
function G(e, t) {
	return e == null || e === "" ? void 0 : W(e, 0, t);
}
function K(e, t) {
	return typeof e == "string" && e !== "" ? e : t;
}
function Qt(e, t) {
	return U(e, t).map((e, n) => {
		if (typeof e.color != "string") throw new V(`${t}[${n}].color is required`);
		return {
			when: H(e.when, `${t}[${n}].when`),
			color: e.color
		};
	});
}
function $t(e, t) {
	return e == null || e === "min" ? "min" : e === "centre" || e === "center" ? "centre" : W(e, 0, t);
}
function en(e, t, n) {
	if (typeof e.entity != "string" || e.entity === "") throw new V(`${t}.entity is required`);
	let r = W(e.min, 0, `${t}.min`), i = W(e.max, 100, `${t}.max`);
	if (r === i) throw new V(`${t}.min and ${t}.max must differ`);
	return {
		entity: e.entity,
		attribute: typeof e.attribute == "string" && e.attribute !== "" ? e.attribute : void 0,
		min: r,
		max: i,
		origin: $t(e.origin, `${t}.origin`),
		reverse: e.reverse === !0,
		clamp: e.clamp !== !1,
		color: K(e.color, n),
		color_rules: Qt(e.color_rules, `${t}.color_rules`)
	};
}
function tn(e, t) {
	if (e == null) return;
	let n = H(e, t);
	if (typeof n.icon != "string" || n.icon === "") throw new V(`${t}.icon is required`);
	return {
		icon: n.icon,
		x: G(n.x, `${t}.x`),
		y: G(n.y, `${t}.y`),
		size: W(n.size, 24, `${t}.size`),
		color: K(n.color, "#ffffff")
	};
}
function nn(e, t) {
	if (e == null) return;
	let n = H(e, t);
	return {
		x: G(n.x, `${t}.x`),
		y: G(n.y, `${t}.y`),
		size: W(n.size, 15, `${t}.size`),
		color: K(n.color, "#ffffff"),
		decimals: W(n.decimals, 0, `${t}.decimals`),
		unit: typeof n.unit == "string" ? n.unit : void 0
	};
}
function rn(e) {
	let t = H(e, "gauge"), n = W(t.gap, 80, "gauge.gap");
	if (n < 0 || n >= 360) throw new V("gauge.gap must be in [0, 360)");
	let r;
	if (t.arc !== void 0 && t.arc !== null) {
		let e = H(t.arc, "gauge.arc");
		r = {
			start: W(e.start, 0, "gauge.arc.start"),
			sweep: W(e.sweep, 0, "gauge.arc.sweep")
		};
	}
	let i = K(t.linecap, "round");
	if (![
		"butt",
		"round",
		"square"
	].includes(i)) throw new V("gauge.linecap must be butt, round or square");
	return {
		radius: W(t.radius, 100, "gauge.radius"),
		width: W(t.width, 20, "gauge.width"),
		gap: n,
		rotation: W(t.rotation, 0, "gauge.rotation"),
		arc: r,
		color: K(t.color, "#282828"),
		color_rules: Qt(t.color_rules, "gauge.color_rules"),
		spacing: W(t.spacing, 10, "gauge.spacing"),
		linecap: i
	};
}
function an(e) {
	let t = U(e, "bars");
	if (t.length === 0) throw new V("bars must contain at least one bar");
	return t.map((e, t) => ({
		...en(e, `bars[${t}]`, "#5794f2"),
		radius: G(e.radius, `bars[${t}].radius`),
		width: W(e.width, 5, `bars[${t}].width`)
	}));
}
function on(e, t) {
	if (e == null) return;
	let n = H(e, "secondary"), r = H(n.track, "secondary.track"), i = W(n.padding, 10, "secondary.padding");
	if (Kt(Wt(t), i) === null) throw new V("secondary does not fit: gauge.gap minus 2 x padding must be at least 5 degrees");
	let a = W(r.width, 15, "secondary.track.width"), o = W(n.inset, 3, "secondary.inset");
	return {
		...en(n, "secondary", "#37c7ff"),
		padding: i,
		radius: G(n.radius, "secondary.radius"),
		width: W(n.width, Math.max(1, a - 2 * o), "secondary.width"),
		track: {
			width: a,
			color: K(r.color, "#1e1e1e"),
			color_rules: Qt(r.color_rules, "secondary.track.color_rules")
		},
		icon: tn(n.icon, "secondary.icon"),
		label: nn(n.label, "secondary.label")
	};
}
function sn(e, t, n) {
	if (e != null) return U(e, "center.segments").map((e, t) => {
		let n = K(e.type, "");
		if (![
			"integer",
			"fraction",
			"unit",
			"text"
		].includes(n)) throw new V(`center.segments[${t}].type must be integer, fraction, unit or text`);
		return {
			type: n,
			text: typeof e.text == "string" ? e.text : void 0,
			size: W(e.size, 20, `center.segments[${t}].size`),
			shift: W(e.shift, 0, `center.segments[${t}].shift`),
			color: typeof e.color == "string" ? e.color : void 0
		};
	});
	let r = [{
		type: "integer",
		size: 60,
		shift: 0
	}];
	return t > 0 && r.push({
		type: "fraction",
		size: 30,
		shift: 0
	}), n && r.push({
		type: "unit",
		size: 20,
		shift: 0
	}), r;
}
function cn(e) {
	let t = H(e, "center"), n = W(t.decimals, 0, "center.decimals");
	if (n < 0 || !Number.isInteger(n)) throw new V("center.decimals must be a non-negative integer");
	let r = K(t.rounding, "floor");
	if (r !== "floor" && r !== "round") throw new V("center.rounding must be floor or round");
	let i = typeof t.unit == "string" && t.unit !== "" ? t.unit : void 0;
	return {
		entity: typeof t.entity == "string" && t.entity !== "" ? t.entity : void 0,
		attribute: typeof t.attribute == "string" && t.attribute !== "" ? t.attribute : void 0,
		scale: W(t.scale, 1, "center.scale"),
		decimals: n,
		rounding: r,
		unit: i,
		color: K(t.color, "#ffffff"),
		segments: sn(t.segments, n, i !== void 0)
	};
}
function ln(e) {
	return U(e, "indicators").map((e, t) => ({
		...tn(e, `indicators[${t}]`),
		when: H(e.when, `indicators[${t}].when`)
	}));
}
function un(e) {
	if (e == null) return;
	let t = H(e, "action");
	if (typeof t.action != "string") throw new V("action.action is required");
	return t;
}
function dn(e) {
	let t = H(e, "config"), n = rn(t.gauge), r;
	if (t.view !== void 0 && t.view !== null) {
		let e = H(t.view, "view");
		if (r = {
			width: W(e.width, 0, "view.width"),
			height: W(e.height, 0, "view.height")
		}, r.width <= 0 || r.height <= 0) throw new V("view.width and view.height must be positive");
	}
	return {
		type: typeof t.type == "string" ? t.type : void 0,
		view: r,
		gauge: n,
		bars: an(t.bars),
		secondary: on(t.secondary, n),
		center: cn(t.center),
		indicators: ln(t.indicators),
		tap_action: un(t.tap_action)
	};
}
function fn(e) {
	let t = /* @__PURE__ */ new Set(), n = (e) => e.forEach((e) => e.when.entity && t.add(e.when.entity));
	n(e.gauge.color_rules);
	for (let r of e.bars) t.add(r.entity), n(r.color_rules);
	e.secondary && (t.add(e.secondary.entity), n(e.secondary.color_rules), n(e.secondary.track.color_rules)), e.center.entity && t.add(e.center.entity);
	for (let n of e.indicators) n.when.entity && t.add(n.when.entity);
	return [...t];
}
// src/cards/gauge/conditions.ts
var pn = ["unavailable", "unknown"];
function mn(e, t, n) {
	let r = e.states[t];
	if (!r) return;
	let i = n ? r.attributes[n] : r.state;
	if (i != null && !(typeof i == "string" && pn.includes(i))) return i;
}
function q(e, t, n) {
	let r = mn(e, t, n);
	if (r === void 0) return;
	let i = typeof r == "number" ? r : parseFloat(String(r));
	return Number.isFinite(i) ? i : void 0;
}
function hn(e, t, n, r) {
	let i = e.entity ?? n, a = e.entity ? e.attribute : e.attribute ?? r;
	if (!i) return !1;
	let o = mn(t, i, a);
	if (e.unavailable !== void 0 && o === void 0 !== e.unavailable || e.state !== void 0 && (o === void 0 || String(o) !== e.state) || e.state_not !== void 0 && (o === void 0 || String(o) === e.state_not)) return !1;
	if (e.gt === void 0 && e.gte === void 0 && e.lt === void 0 && e.lte === void 0 && e.eq === void 0 && e.between === void 0 && e.outside === void 0) return !0;
	let s = q(t, i, a);
	return !(s === void 0 || e.gt !== void 0 && !(s > e.gt) || e.gte !== void 0 && !(s >= e.gte) || e.lt !== void 0 && !(s < e.lt) || e.lte !== void 0 && !(s <= e.lte) || e.eq !== void 0 && s !== e.eq || e.between && !(s >= e.between[0] && s <= e.between[1]) || e.outside && !(s < e.outside[0] || s > e.outside[1]));
}
function J(e, t, n, r, i) {
	for (let t of e) if (hn(t.when, n, r, i)) return t.color;
	return t;
}
// src/cards/gauge/layout.ts
var gn = .78, _n = .4, vn = 15, yn = .36, bn = "—";
function xn(e) {
	let t = e.bars.length;
	return e.bars.map((n, r) => n.radius ?? e.gauge.radius + ((t - 1) / 2 - r) * e.gauge.spacing);
}
function Sn(e) {
	if (e.view) return e.view;
	let t = e.gauge, n = xn(e), r = t.radius + t.width / 2;
	if (e.bars.forEach((e, t) => {
		r = Math.max(r, n[t] + e.width / 2);
	}), e.secondary) {
		let n = e.secondary;
		r = Math.max(r, (n.radius ?? t.radius) + n.track.width / 2);
	}
	let i = Math.ceil(2 * (r + vn));
	return {
		width: i,
		height: i
	};
}
function Cn(e, t) {
	let n = e.center, r = Math.abs(t * n.scale), i = 10 ** n.decimals, a = n.rounding === "round" ? Math.round(r * i) : Math.floor(r * i + 1e-9), o = Math.floor(a / i), s = String(a % i).padStart(n.decimals, "0");
	return {
		integer: (t * n.scale < 0 && a !== 0 ? "-" : "") + String(o),
		fraction: s
	};
}
function wn(e, t) {
	let n = e.center, r = n.segments[0]?.size ?? 20, i = q(t, n.entity ?? e.bars[0].entity, n.entity ? n.attribute : n.attribute ?? e.bars[0].attribute);
	if (i === void 0) return [{
		text: bn,
		size: r,
		dy: 0,
		color: n.color
	}];
	let a = Cn(e, i), o = [], s = 0;
	for (let e of n.segments) {
		let t;
		switch (e.type) {
			case "integer":
				t = a.integer;
				break;
			case "fraction":
				t = n.decimals > 0 ? `.${a.fraction}` : "";
				break;
			case "unit":
				t = n.unit ?? "";
				break;
			default: t = e.text ?? "";
		}
		t !== "" && (o.push({
			text: t,
			size: e.size,
			dy: -(e.shift - s),
			color: e.color ?? n.color
		}), s = e.shift);
	}
	return o;
}
function Y(e, t, n, r, i, a) {
	return {
		path: Zt(e, t, n, a.start, a.sweep),
		start: a.start,
		sweep: a.sweep,
		radius: n,
		width: r,
		color: i
	};
}
function Tn(e, t) {
	let n = e.gauge, { width: r, height: i } = Sn(e), a = r / 2, o = i / 2, s = Wt(n), c = Gt(s), l = e.bars[0], u = {
		width: r,
		height: i,
		linecap: n.linecap,
		track: Y(a, o, n.radius, n.width, J(n.color_rules, n.color, t, l.entity, l.attribute), s),
		bars: [],
		center: {
			x: a,
			y: o + (e.center.segments[0]?.size ?? 20) * yn,
			runs: []
		},
		indicators: []
	}, d = xn(e);
	e.bars.forEach((e, n) => {
		let r = q(t, e.entity, e.attribute), i = J(e.color_rules, e.color, t, e.entity, e.attribute), c = r === void 0 ? {
			start: s.start,
			sweep: 0
		} : Xt(s, e, r);
		u.bars.push(Y(a, o, d[n], e.width, i, c));
	});
	let f = e.secondary;
	if (f) {
		let e = Kt(s, f.padding), r = f.radius ?? n.radius;
		u.secondaryTrack = Y(a, o, r, f.track.width, J(f.track.color_rules, f.track.color, t, f.entity, f.attribute), e);
		let i = q(t, f.entity, f.attribute), l = i === void 0 ? {
			start: e.start,
			sweep: 0
		} : Xt(e, f, i);
		if (u.secondaryBar = Y(a, o, r, f.width, J(f.color_rules, f.color, t, f.entity, f.attribute), l), f.icon) {
			let e = B(a, o, n.radius * gn, c);
			u.secondaryIcon = {
				icon: f.icon.icon,
				x: f.icon.x === void 0 ? e.x : a + f.icon.x,
				y: f.icon.y === void 0 ? e.y : o + f.icon.y,
				size: f.icon.size,
				color: f.icon.color
			};
		}
		if (f.label && i !== void 0) {
			let e = B(a, o, r, c), t = 10 ** f.label.decimals;
			u.secondaryLabel = {
				text: `${(Math.round(i * t) / t).toFixed(f.label.decimals)}${f.label.unit ?? ""}`,
				x: f.label.x === void 0 ? e.x : a + f.label.x,
				y: f.label.y === void 0 ? e.y + f.label.size * yn : o + f.label.y,
				size: f.label.size,
				color: f.label.color
			};
		}
	}
	u.center.runs = wn(e, t);
	let p = e.indicators.filter((e) => hn(e.when, t)), m = B(a, o, n.radius * _n, c);
	return p.forEach((e, t) => {
		let n = (t - (p.length - 1) / 2) * (e.size + 4);
		u.indicators.push({
			icon: e.icon,
			x: e.x === void 0 ? m.x + n : a + e.x,
			y: e.y === void 0 ? m.y : o + e.y,
			size: e.size,
			color: e.color
		});
	}), u;
}
// src/cards/gauge/gauge-card.ts
var En = 56, Dn = class extends N {
	constructor(...e) {
		super(...e), this._entities = [], this._tap = () => {
			if (!this._config) return;
			let e = this._config.center.entity ?? this._config.bars[0].entity, t = this._config.tap_action ?? { action: "more-info" };
			t.action !== "none" && this.dispatchEvent(new CustomEvent("hass-action", {
				bubbles: !0,
				composed: !0,
				detail: {
					config: {
						entity: e,
						tap_action: t
					},
					action: "tap"
				}
			}));
		};
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			_config: { state: !0 },
			_error: { state: !0 }
		};
	}
	static getStubConfig() {
		return {
			gauge: {
				radius: 100,
				width: 20
			},
			bars: [{
				entity: "",
				min: 0,
				max: 100
			}]
		};
	}
	static async getConfigElement() {
		return document.createElement("smart-mirror-gauge-editor");
	}
	setConfig(e) {
		try {
			this._config = dn(e), this._entities = fn(this._config), this._error = void 0;
		} catch (e) {
			throw e instanceof V ? Error(e.message) : e;
		}
	}
	getCardSize() {
		return this._config ? Math.ceil(this._viewHeight() / 50) : 4;
	}
	getGridOptions() {
		return {
			columns: 6,
			rows: Math.max(2, Math.round(this._viewHeight() / En)),
			min_columns: 3,
			min_rows: 2
		};
	}
	shouldUpdate(e) {
		if (!this._config) return !1;
		if (e.has("_config") || e.has("_error")) return !0;
		let t = e.get("hass");
		return !t || !this.hass || this._entities.some((e) => t.states[e] !== this.hass.states[e]);
	}
	render() {
		if (!this._config || !this.hass) return O;
		let e = Tn(this._config, this.hass);
		return T`
      <ha-card @click=${this._tap}>
        <svg viewBox="0 0 ${e.width} ${e.height}" style="max-width:${e.width}px" role="img" aria-label=${this._ariaLabel(e)}>
          ${this._arc(e.track, e.linecap, "track")} ${e.secondaryTrack ? this._arc(e.secondaryTrack, e.linecap) : O}
          ${e.secondaryBar ? this._arc(e.secondaryBar, e.linecap) : O}
          ${e.bars.map((t) => this._arc(t, e.linecap))} ${this._center(e)}
          ${e.secondaryIcon ? this._icon(e.secondaryIcon) : O} ${e.indicators.map((e) => this._icon(e))}
          ${e.secondaryLabel ? E`<text x=${e.secondaryLabel.x} y=${e.secondaryLabel.y} font-size=${e.secondaryLabel.size}
                fill=${e.secondaryLabel.color} text-anchor="middle">${e.secondaryLabel.text}</text>` : O}
        </svg>
      </ha-card>
    `;
	}
	_viewHeight() {
		return this._config ? Sn(this._config).height : 250;
	}
	_ariaLabel(e) {
		return e.center.runs.map((e) => e.text).join("");
	}
	_arc(e, t, n = "") {
		return e.path === "" ? O : E`<path class=${n} d=${e.path} fill="none" stroke=${e.color} stroke-width=${e.width}
      stroke-linecap=${t} />`;
	}
	_center(e) {
		return E`<text x=${e.center.x} y=${e.center.y} text-anchor="middle">
      ${e.center.runs.map((e) => E`<tspan font-size=${e.size} dy=${e.dy} fill=${e.color}>${e.text}</tspan>`)}
    </text>`;
	}
	_icon(e) {
		if (e.icon.startsWith("M")) {
			let t = e.size / 24;
			return E`<path d=${e.icon} fill=${e.color}
        transform="translate(${e.x - e.size / 2} ${e.y - e.size / 2}) scale(${t})" />`;
		}
		return E`<foreignObject x=${e.x - e.size / 2} y=${e.y - e.size / 2} width=${e.size} height=${e.size}>
      <ha-icon .icon=${e.icon} style="--mdc-icon-size:${e.size}px;color:${e.color};display:flex"></ha-icon>
    </foreignObject>`;
	}
	static {
		this.styles = o`
    ha-card {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100%;
      cursor: pointer;
      box-sizing: border-box;
    }
    svg {
      width: 100%;
      height: 100%;
      max-height: 100%;
    }
    text {
      dominant-baseline: alphabetic;
      font-family: var(--ha-card-font-family, inherit);
    }
  `;
	}
};
customElements.get("smart-mirror-gauge") || customElements.define("smart-mirror-gauge", Dn), window.customCards = window.customCards || [], window.customCards.push({
	type: "smart-mirror-gauge",
	name: "Smart Mirror Gauge",
	description: "Configurable multi-bar arc gauge with a secondary bar, centre display and colour rules.",
	preview: !0
});
// src/cards/floorplan/size.ts
var On = {
	width: 100,
	height: 100
};
function kn(e) {
	let t = /<svg\b[^>]*>/i.exec(e)?.[0];
	if (!t) return On;
	let n = (e) => RegExp(`\\s${e}\\s*=\\s*["']([^"']*)["']`, "i").exec(t)?.[1], r = n("viewBox")?.trim().split(/[\s,]+/).map(Number);
	if (r && r.length === 4 && r[2] > 0 && r[3] > 0) return {
		width: r[2],
		height: r[3]
	};
	let i = parseFloat(n("width") ?? ""), a = parseFloat(n("height") ?? "");
	return i > 0 && a > 0 ? {
		width: i,
		height: a
	} : On;
}
var An = /* @__PURE__ */ new Map();
function jn(e) {
	let t = An.get(e);
	return t || (t = fetch(e).then((e) => e.ok ? e.text() : Promise.reject(Error(e.statusText))).then(kn).catch(() => On), An.set(e, t)), t;
}
// src/cards/floorplan/editor.ts
var Mn = [
	"light",
	"door",
	"window",
	"occupancy",
	"alert",
	"custom"
], X = (e, t) => ({
	name: e,
	selector: { select: {
		mode: "dropdown",
		options: t.map((e) => ({
			value: e,
			label: e
		}))
	} }
}), Z = (e) => ({
	name: e,
	selector: { number: {
		mode: "box",
		step: "any"
	} }
}), Nn = [{
	name: "floorplan",
	selector: { text: {} }
}, {
	type: "grid",
	name: "",
	schema: [Z("width"), Z("height")]
}], Pn = [{
	name: "entity",
	selector: { entity: {} }
}, {
	type: "grid",
	name: "",
	schema: [
		X("kind", Mn),
		X("shape", ["circle", "rect"]),
		Z("size"),
		Z("width"),
		Z("height"),
		Z("x"),
		Z("y")
	]
}], Fn = [
	{
		name: "name",
		selector: { text: {} }
	},
	{
		type: "grid",
		name: "",
		schema: [X("kind", Mn), X("mode", ["any", "all"])]
	},
	{
		name: "entities",
		selector: { entity: { multiple: !0 } }
	},
	{
		name: "area",
		selector: { area: {} }
	}
], In = {
	floorplan: "House SVG URL",
	width: "Width",
	height: "Height",
	entity: "Entity",
	entities: "Entities",
	area: "Area",
	kind: "Kind",
	shape: "Shape",
	size: "Size",
	mode: "Highlight when",
	name: "Name",
	x: "X",
	y: "Y"
}, Ln = (e) => Object.fromEntries(Object.entries(e).filter(([, e]) => e !== void 0 && e !== "" && !(Array.isArray(e) && e.length === 0))), Rn = class extends N {
	constructor(...e) {
		super(...e), this._config = {}, this._natural = {
			width: 100,
			height: 100
		}, this._tool = "select", this._draft = [], this._loaded = "", this._label = (e) => In[e.name] ?? e.name, this._closeRoom = (e) => {
			e.stopPropagation(), this._finishRoom();
		};
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			_config: { state: !0 },
			_natural: { state: !0 },
			_tool: { state: !0 },
			_sel: { state: !0 },
			_draft: { state: !0 }
		};
	}
	setConfig(e) {
		this._config = e, this._refreshSize();
	}
	_refreshSize() {
		let e = this._config.floorplan;
		e && e !== this._loaded && (this._loaded = e, jn(e).then((t) => {
			this._loaded === e && (this._natural = t);
		}));
	}
	get _size() {
		return this._natural;
	}
	_fire(e) {
		this._config = e, this._refreshSize(), this.dispatchEvent(new CustomEvent("config-changed", {
			detail: { config: e },
			bubbles: !0,
			composed: !0
		}));
	}
	_point(e) {
		let t = this.renderRoot.querySelector("svg.canvas"), n = new DOMPoint(e.clientX, e.clientY).matrixTransform(t.getScreenCTM().inverse());
		return [Math.round(n.x), Math.round(n.y)];
	}
	_down(e) {
		let [t, n] = this._point(e);
		if (this._tool === "marker") {
			let e = [...this._config.markers ?? [], {
				entity: "",
				x: t,
				y: n,
				kind: "light"
			}];
			this._fire({
				...this._config,
				markers: e
			}), this._sel = {
				type: "marker",
				index: e.length - 1
			}, this._tool = "select";
		} else this._tool === "room" ? this._draft = [...this._draft, [t, n]] : this._sel = void 0;
	}
	_startDrag(e, t, n) {
		this._tool === "select" && (e.stopPropagation(), this._drag = t, this._sel = n, e.currentTarget.closest("svg").setPointerCapture(e.pointerId));
	}
	_selectRoom(e, t) {
		this._tool === "select" && (e.stopPropagation(), this._sel = {
			type: "room",
			index: t
		});
	}
	_move(e) {
		let t = this._drag;
		if (!t) return;
		let [n, r] = this._point(e);
		if (t.type === "marker") {
			let e = [...this._config.markers];
			e[t.index] = {
				...e[t.index],
				x: n,
				y: r
			}, this._fire({
				...this._config,
				markers: e
			});
			return;
		}
		let i = [...this._config.rooms], a = [...i[t.index].points];
		a[t.vertex] = [n, r], i[t.index] = {
			...i[t.index],
			points: a
		}, this._fire({
			...this._config,
			rooms: i
		});
	}
	_finishRoom() {
		if (this._draft.length < 3) return;
		let e = [...this._config.rooms ?? [], {
			name: "",
			kind: "occupancy",
			points: this._draft,
			entities: []
		}];
		this._fire({
			...this._config,
			rooms: e
		}), this._sel = {
			type: "room",
			index: e.length - 1
		}, this._draft = [], this._tool = "select";
	}
	_undoPoint() {
		this._draft = this._draft.slice(0, -1);
	}
	_setTool(e) {
		this._tool = e, this._draft = [];
	}
	_remove() {
		let e = this._sel;
		if (!e) return;
		let t = e.type === "marker" ? "markers" : "rooms";
		this._fire({
			...this._config,
			[t]: this._config[t].filter((t, n) => n !== e.index)
		}), this._sel = void 0;
	}
	_edit(e, t, n) {
		let r = [...this._config[e]];
		r[t] = Ln(n), this._fire({
			...this._config,
			[e]: r
		});
	}
	_canvas() {
		let { width: e, height: t } = this._size, n = Math.max(e, t) / 100, r = this._config.markers ?? [], i = this._config.rooms ?? [], a = this._sel;
		return T`
      <svg
        class="canvas ${this._tool}"
        viewBox="0 0 ${e} ${t}"
        @pointerdown=${this._down}
        @pointermove=${this._move}
        @pointerup=${() => this._drag = void 0}
      >
        ${this._config.floorplan ? E`<image href=${this._config.floorplan} x="0" y="0" width=${e} height=${t} />` : O}
        ${i.map((e, t) => {
			let r = a?.type === "room" && a.index === t, i = e.points ?? [];
			return E`
            <polygon class="room ${r ? "selected" : ""}" points=${i.map((e) => e.join(",")).join(" ")}
              @pointerdown=${(e) => this._selectRoom(e, t)} />
            ${r ? i.map((e, r) => E`<circle class="vertex" cx=${e[0]} cy=${e[1]} r=${n * 1.5}
                    @pointerdown=${(e) => this._startDrag(e, {
				type: "vertex",
				index: t,
				vertex: r
			}, {
				type: "room",
				index: t
			})} />`) : O}`;
		})}
        ${r.map((e, t) => {
			let n = e.size ?? 10, r = e.width ?? n, i = e.height ?? n, o = a?.type === "marker" && a.index === t, s = (e) => this._startDrag(e, {
				type: "marker",
				index: t
			}, {
				type: "marker",
				index: t
			});
			return (e.shape ?? (e.kind === "door" || e.kind === "window" ? "rect" : "circle")) === "rect" ? E`<rect class="marker ${o ? "selected" : ""}" x=${e.x - r / 2} y=${e.y - i / 2} width=${r} height=${i} @pointerdown=${s} />` : E`<ellipse class="marker ${o ? "selected" : ""}" cx=${e.x} cy=${e.y} rx=${r / 2} ry=${i / 2} @pointerdown=${s} />`;
		})}
        ${this._draft.length > 0 ? E`<polyline class="draft" points=${this._draft.map((e) => e.join(",")).join(" ")} />
              ${this._draft.map((e, t) => E`<circle class="vertex ${t === 0 && this._draft.length >= 3 ? "close" : ""}" cx=${e[0]} cy=${e[1]} r=${n * 1.5}
                  @pointerdown=${t === 0 && this._draft.length >= 3 ? this._closeRoom : O} />`)}` : O}
      </svg>
    `;
	}
	_details() {
		let e = this._sel;
		if (!e) return O;
		let t = e.type === "marker" ? "markers" : "rooms", n = this._config[t]?.[e.index];
		return n ? T`
      <ha-form
        .hass=${this.hass}
        .data=${n}
        .schema=${e.type === "marker" ? Pn : Fn}
        .computeLabel=${this._label}
        @value-changed=${(r) => this._edit(t, e.index, {
			...n,
			...r.detail.value
		})}
      ></ha-form>
      <button class="danger" @click=${this._remove}>Delete ${e.type}</button>
    ` : O;
	}
	render() {
		return this.hass ? T`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${Nn}
        .computeLabel=${this._label}
        @value-changed=${(e) => this._fire(Ln({
			...this._config,
			...e.detail.value
		}))}
      ></ha-form>
      <div class="tools">
        ${[
			["select", "Select / move"],
			["marker", "Add marker"],
			["room", "Draw room"]
		].map(([e, t]) => T`<button class=${this._tool === e ? "active" : ""} @click=${() => this._setTool(e)}>${t}</button>`)}
        ${this._tool === "room" ? T`<button ?disabled=${this._draft.length === 0} @click=${this._undoPoint}>Undo point</button>
              <button class="active" ?disabled=${this._draft.length < 3} @click=${this._finishRoom}>Finish room</button>` : O}
      </div>
      <p class="hint">
        ${this._tool === "marker" ? "Click the plan to place a marker." : this._tool === "room" ? `Click each corner of the room, then press Finish room or click the first point to close it. (${this._draft.length} placed, at least 3 needed)` : "Select to edit. Drag markers and room corners to move them."}
      </p>
      ${this._canvas()} ${this._details()}
    ` : O;
	}
	static {
		this.styles = o`
    .canvas {
      width: 100%;
      background: #222;
      touch-action: none;
      user-select: none;
    }
    .canvas.marker,
    .canvas.room {
      cursor: crosshair;
    }
    .tools {
      display: flex;
      gap: 8px;
      margin: 12px 0 4px;
    }
    .hint {
      margin: 4px 0 8px;
      color: var(--secondary-text-color);
    }
    button {
      padding: 6px 12px;
      border: 1px solid var(--divider-color);
      border-radius: 6px;
      background: var(--card-background-color);
      color: var(--primary-text-color);
      cursor: pointer;
    }
    button.active {
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }
    button.danger {
      margin-top: 8px;
      color: var(--error-color, #c00);
    }
    .marker {
      fill: #ffd400;
      stroke: #000;
      stroke-width: 0.5;
      cursor: move;
    }
    .room {
      fill: #4caf50;
      fill-opacity: 0.3;
      stroke: #4caf50;
      cursor: pointer;
    }
    .selected {
      stroke: #fff;
      stroke-width: 1;
    }
    .vertex {
      fill: #fff;
      stroke: #000;
      cursor: move;
    }
    .vertex.close {
      fill: #4caf50;
    }
    button:disabled {
      opacity: 0.5;
      cursor: default;
    }
    .draft {
      fill: none;
      stroke: #fff;
      stroke-dasharray: 3;
    }
  `;
	}
};
customElements.get("smart-mirror-floorplan-editor") || customElements.define("smart-mirror-floorplan-editor", Rn);
// src/cards/floorplan/colors.ts
var zn = {
	light: "var(--smart-mirror-floorplan-light, #ffd400)",
	door: "var(--smart-mirror-floorplan-door, #42a2dd)",
	window: "var(--smart-mirror-floorplan-window, #42a2dd)",
	occupancy: "var(--smart-mirror-floorplan-occupancy, #4caf50)",
	alert: "var(--smart-mirror-floorplan-alert, #c00000)",
	custom: "var(--smart-mirror-floorplan-custom, #ffffff)"
}, Bn = "var(--smart-mirror-floorplan-off, #444444)", Vn = "var(--smart-mirror-floorplan-unavailable, #c00000)";
function Hn(e, t, n, r, i, a) {
	return e === "unavailable" ? {
		fill: Vn,
		opacity: 1
	} : e === "off" ? {
		fill: Bn,
		opacity: .6
	} : {
		fill: J(r, n ?? zn[t], i, a),
		opacity: 1
	};
}
function Un(e, t, n, r, i, a) {
	if (e === "on") return {
		fill: J(r, n ?? zn[t], i, a),
		opacity: .35
	};
}
// src/cards/floorplan/config.ts
var Q = class extends Error {}, Wn = [
	"light",
	"door",
	"window",
	"occupancy",
	"alert",
	"custom"
], Gn = ["circle", "rect"], Kn = ["any", "all"], qn = 10;
function $(e, t) {
	if (typeof e != "number" || !Number.isFinite(e)) throw new Q(`${t} must be a number`);
	return e;
}
function Jn(e, t, n, r) {
	if (e === void 0) return n;
	if (!t.includes(e)) throw new Q(`${r} must be one of ${t.join(", ")}`);
	return e;
}
function Yn(e, t) {
	if (!e || typeof e != "object" || Array.isArray(e)) throw new Q(`${t} must be an object`);
	return e;
}
function Xn(e, t) {
	let n = `markers[${t}]`, r = Yn(e, n);
	if (typeof r.entity != "string" || r.entity === "") throw new Q(`${n}.entity is required`);
	let i = Jn(r.kind, Wn, "light", `${n}.kind`), a = r.size === void 0 ? qn : $(r.size, `${n}.size`);
	return {
		entity: r.entity,
		x: $(r.x, `${n}.x`),
		y: $(r.y, `${n}.y`),
		kind: i,
		shape: Jn(r.shape, Gn, i === "door" || i === "window" ? "rect" : "circle", `${n}.shape`),
		width: r.width === void 0 ? a : $(r.width, `${n}.width`),
		height: r.height === void 0 ? a : $(r.height, `${n}.height`),
		color: r.color,
		color_rules: r.color_rules ?? [],
		tap_action: r.tap_action
	};
}
function Zn(e, t) {
	let n = `rooms[${t}]`, r = Yn(e, n);
	if (!Array.isArray(r.points) || r.points.length < 3) throw new Q(`${n}.points needs at least 3 points`);
	let i = r.points.map((e, t) => {
		if (!Array.isArray(e) || e.length !== 2) throw new Q(`${n}.points[${t}] must be [x, y]`);
		return [$(e[0], `${n}.points[${t}][0]`), $(e[1], `${n}.points[${t}][1]`)];
	}), a = r.entities ?? (r.entity ? [r.entity] : []);
	if (!Array.isArray(a) || a.some((e) => typeof e != "string")) throw new Q(`${n}.entities must be a list of entity ids`);
	return {
		name: r.name ?? "",
		points: i,
		kind: Jn(r.kind, Wn, "occupancy", `${n}.kind`),
		mode: Jn(r.mode, Kn, "any", `${n}.mode`),
		entities: a,
		area: r.area,
		color: r.color,
		color_rules: r.color_rules ?? [],
		tap_action: r.tap_action
	};
}
function Qn(e) {
	let t = Yn(e, "config");
	if (typeof t.floorplan != "string" || t.floorplan === "") throw new Q("floorplan is required");
	let n = t.markers ?? [], r = t.rooms ?? [];
	if (!Array.isArray(n) || !Array.isArray(r)) throw new Q("markers and rooms must be lists");
	return {
		floorplan: t.floorplan,
		width: t.width === void 0 ? void 0 : $(t.width, "width"),
		height: t.height === void 0 ? void 0 : $(t.height, "height"),
		markers: n.filter((e) => !(e && e.entity === "")).map(Xn),
		rooms: r.map(Zn)
	};
}
function $n(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e.markers) t.add(n.entity), n.color_rules.forEach((e) => e.when.entity && t.add(e.when.entity));
	for (let n of e.rooms) n.entities.forEach((e) => t.add(e)), n.color_rules.forEach((e) => e.when.entity && t.add(e.when.entity));
	return [...t];
}
// src/cards/floorplan/state.ts
var er = [
	"on",
	"open",
	"home",
	"occupied",
	"unlocked"
], tr = ["unavailable", "unknown"], nr = {
	occupancy: [
		"motion",
		"occupancy",
		"presence"
	],
	door: [
		"door",
		"garage_door",
		"opening"
	],
	window: ["window", "opening"],
	alert: [
		"smoke",
		"moisture",
		"gas",
		"carbon_monoxide",
		"safety",
		"problem",
		"tamper"
	]
};
function rr(e, t) {
	let n = e.states[t];
	return !n || tr.includes(n.state) ? "unavailable" : er.includes(n.state) ? "on" : "off";
}
function ir(e, t, n) {
	let r = [];
	for (let [i, a] of Object.entries(e.entities ?? {})) {
		if (!a || (a.area_id ?? (a.device_id ? e.devices?.[a.device_id]?.area_id : void 0)) !== t) continue;
		let o = i.split(".")[0];
		if (n === "light") {
			o === "light" && r.push(i);
			continue;
		}
		if (n === "custom") {
			r.push(i);
			continue;
		}
		let s = nr[n] ?? [], c = e.states[i]?.attributes.device_class, l = o === "cover" && (n === "door" || n === "window");
		(o === "binary_sensor" && c && s.includes(c) || l && (!c || s.includes(c))) && r.push(i);
	}
	return r;
}
function ar(e, t) {
	let n = new Set(t.entities);
	return t.area && ir(e, t.area, t.kind).forEach((e) => n.add(e)), [...n];
}
function or(e, t) {
	let n = ar(e, t).map((t) => rr(e, t)).filter((e) => e !== "unavailable");
	return n.length === 0 ? "unavailable" : (t.mode === "all" ? n.every((e) => e === "on") : n.some((e) => e === "on")) ? "on" : "off";
}
// src/cards/floorplan/floorplan-card.ts
var sr = class extends N {
	constructor(...e) {
		super(...e), this._entities = [];
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			_config: { state: !0 },
			_natural: { state: !0 }
		};
	}
	static getStubConfig() {
		return {
			floorplan: "/local/house.svg",
			markers: [],
			rooms: []
		};
	}
	static async getConfigElement() {
		return document.createElement("smart-mirror-floorplan-editor");
	}
	setConfig(e) {
		try {
			this._config = Qn(e);
		} catch (e) {
			throw e instanceof Q ? Error(e.message) : e;
		}
		this._entities = $n(this._config);
		let t = this._config;
		jn(t.floorplan).then((e) => {
			this._config === t && (this._natural = e);
		});
	}
	getCardSize() {
		return 6;
	}
	getGridOptions() {
		return {
			columns: 6,
			rows: 6,
			min_columns: 3,
			min_rows: 3
		};
	}
	shouldUpdate(e) {
		if (!this._config) return !1;
		if (e.has("_config") || e.has("_natural")) return !0;
		let t = e.get("hass");
		return !t || !this.hass || this._config.rooms.some((e) => e.area) && (t.entities !== this.hass.entities || t.devices !== this.hass.devices) ? !0 : this._entities.some((e) => t.states[e] !== this.hass.states[e]);
	}
	render() {
		let e = this._natural;
		if (!this._config || !this.hass || !e) return O;
		let t = this._config, n = this.hass, { width: r, height: i } = e;
		return T`
      <ha-card>
        <svg viewBox="0 0 ${r} ${i}" style=${this._svgStyle(t)} role="img" aria-label="Floorplan">
          <image href=${t.floorplan} x="0" y="0" width=${r} height=${i} />
          ${t.rooms.map((e) => {
			let t = ar(n, e)[0], r = Un(or(n, e), e.kind, e.color, e.color_rules, n, t);
			return r ? E`<polygon points=${e.points.map((e) => e.join(",")).join(" ")} fill=${r.fill}
              fill-opacity=${r.opacity} @click=${() => this._tap(t, e.tap_action)} />` : O;
		})}
          ${t.markers.map((e) => {
			let t = rr(n, e.entity), r = Hn(t, e.kind, e.color, e.color_rules, n, e.entity), i = () => this._tap(e.entity, e.tap_action);
			return e.shape === "circle" ? E`<ellipse class=${t} cx=${e.x} cy=${e.y} rx=${e.width / 2} ry=${e.height / 2}
                  fill=${r.fill} fill-opacity=${r.opacity} @click=${i} />` : E`<rect class=${t} x=${e.x - e.width / 2} y=${e.y - e.height / 2} width=${e.width}
                  height=${e.height} fill=${r.fill} fill-opacity=${r.opacity} @click=${i} />`;
		})}
        </svg>
      </ha-card>
    `;
	}
	_svgStyle(e) {
		return !e.width && !e.height ? "" : `width:${e.width ? `${e.width}px` : "auto"};height:${e.height ? `${e.height}px` : "auto"};max-width:none;max-height:none`;
	}
	_tap(e, t) {
		let n = t ?? { action: "more-info" };
		e && n.action !== "none" && this.dispatchEvent(new CustomEvent("hass-action", {
			bubbles: !0,
			composed: !0,
			detail: {
				config: {
					entity: e,
					tap_action: n
				},
				action: "tap"
			}
		}));
	}
	static {
		this.styles = o`
    ha-card {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100%;
      box-sizing: border-box;
    }
    svg {
      width: 100%;
      height: 100%;
      max-height: 100%;
    }
    polygon,
    ellipse,
    rect {
      cursor: pointer;
    }
  `;
	}
};
customElements.get("smart-mirror-floorplan") || customElements.define("smart-mirror-floorplan", sr), window.customCards = window.customCards || [], window.customCards.push({
	type: "smart-mirror-floorplan",
	name: "Smart Mirror Floorplan",
	description: "Lights, doors and room highlights placed over a house drawing.",
	preview: !0
});
