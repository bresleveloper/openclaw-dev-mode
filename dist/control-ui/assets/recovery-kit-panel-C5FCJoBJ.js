import{n as e}from"./rolldown-runtime-BWaJ3C7D.js";import{Es as t}from"./_3____________________________.js";import{$F as n,GO as r,Ll as i,QP as a,Rl as o,Ul as s,Vl as c,ZF as l,eF as u,eI as d,qO as f}from"./_1_____________________________.js";import{Kn as p,X as m,qn as h}from"./deferred-ui-support-CAcLCFEL.js";import{G as g,H as _,N as v,S as y,_ as ee,d as b,f as x,g as S,l as C,m as w,s as T,u as E,vt as D,x as O}from"./_5____________________.js";import{n as te,t as ne}from"./en-openclaw-id-dialogs-YzrTOd8W.js";import{r as k,t as re}from"./ui-error-CvCscp9n.js";import{p as ie,t as A}from"./src-BDHXokM7.js";import{t as j}from"./claw-name-DP-lVUWZ.js";function ae(){document.dispatchEvent(new CustomEvent(`OPButtonAdded`))}function oe(e){let t=`none.name.honorific-prefix.given-name.additional-name.family-name.honorific-suffix.nickname.organization-title.username.new-password.current-password.one-time-code.organization.street-address.address-line1.address-line2.address-line3.address-level1.address-level2.address-level3.address-level4.country.country-name.postal-code.cc-name.cc-given-name.cc-additional-name.cc-family-name.cc-number.cc-exp.cc-exp-month.cc-exp-year.cc-csc.cc-type.transaction-currency.transaction-amount.language.bday.bday-day.bday-month.bday-year.sex.url.tel.tel-country-code.tel-national.tel-area-code.tel-local.tel-local-prefix.tel-local-suffix.tel-extension.email.impp`.split(`.`);if(!e.fields){console.error(`Missing 'fields' array in save request.`);return}e.fields.forEach(e=>{e.autocomplete?t.find(t=>t===e.autocomplete)||console.error(`String '${e.autocomplete}' is an invalid input. Autocomplete type must be one of the following: ${t.join(`, `)}.`):console.error(`Fields array is missing 'autocomplete' designation.`)});let n=new TextEncoder().encode(JSON.stringify(e)),r=n.length,i=[];for(let e=0;e<r;e++)i[e]=String.fromCharCode(n[e]);let a=i.join(``);return btoa(a)}function se(){if(typeof window<`u`)return window;if(typeof globalThis<`u`)return globalThis;throw Error(`unable to locate global object`)}var M,N;function P(){return(P=e((()=>{M=()=>se().crypto.getRandomValues(new Uint32Array(1))[0].toString(36),N=class extends HTMLElement{constructor(){super(),this.internalId=M(),this.errorMessages=[],this.ctaUrls={en:`https://1password.com/landing/save-button/?utm_medium=promo&utm_source=save-button&utm_campaign=save-in-1password`,es:`https://1password.com/es/landing/save-button/?utm_medium=promo&utm_source=save-button&utm_campaign=save-in-1password`,de:`https://1password.com/de/landing/save-button/?utm_medium=promo&utm_source=save-button&utm_campaign=save-in-1password`,fr:`https://1password.com/fr/landing/save-button/?utm_medium=promo&utm_source=save-button&utm_campaign=save-in-1password`,it:`https://1password.com/it/landing/save-button/?utm_medium=promo&utm_source=save-button&utm_campaign=save-in-1password`,ja:`https://1password.com/jp/landing/save-button/?utm_medium=promo&utm_source=save-button&utm_campaign=save-in-1password`,ko:`https://1password.com/ko/landing/save-button/?utm_medium=promo&utm_source=save-button&utm_campaign=save-in-1password`,pt:`https://1password.com/pt/landing/save-button/?utm_medium=promo&utm_source=save-button&utm_campaign=save-in-1password`,ru:`https://1password.com/ru/landing/save-button/?utm_medium=promo&utm_source=save-button&utm_campaign=save-in-1password`,"zh-CN":`https://1password.com/zh-cn/landing/save-button/?utm_medium=promo&utm_source=save-button&utm_campaign=save-in-1password`,"zh-TW":`https://1password.com/zh-tw/landing/save-button/?utm_medium=promo&utm_source=save-button&utm_campaign=save-in-1password`},document.addEventListener(`OPButtonEvent`,e=>{let t=e.detail;t.buttonId===this.internalId&&(t.error?this._setModalContent(this._localize(t.header),t.body,!0,!0):this._setModalContent(this._localize(t.header),t.body,!0))})}_loadFonts(){if(document.querySelector(`style[data-description="onepassword-font-faces"]`))return;let e=document.createElement(`style`);e.dataset.description=`onepassword-font-faces`,e.appendChild(document.createTextNode(`@font-face {
      font-display: swap;
      font-family: "Inter";
      font-style: normal;
      font-weight: 400 600;
      src: url(./src/fonts/Inter-roman.var.woff2) format("woff2");
    }`)),document.head.appendChild(e)}_infoIconSvg(e){switch(e){case`dark`:return`<path fill-rule="evenodd" clip-rule="evenodd" d="M16 8C16 12.4183 12.4183 16 8 16C3.58172 16 0 12.4183 0 8C0 3.58172 3.58172 0 8 0C12.4183 0 16 3.58172 16 8ZM7 8C7 7.44772 7.44772 7 8 7C8.55229 7 9 7.44772 9 8V11C9 11.5523 8.55229 12 8 12C7.44772 12 7 11.5523 7 11V8ZM8 6C8.55229 6 9 5.55228 9 5C9 4.44772 8.55229 4 8 4C7.44772 4 7 4.44772 7 5C7 5.55228 7.44772 6 8 6Z" fill="#85BEFF"/>`;default:return`<path fill-rule="evenodd" clip-rule="evenodd" d="M8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14ZM16 8C16 12.4183 12.4183 16 8 16C3.58172 16 0 12.4183 0 8C0 3.58172 3.58172 0 8 0C12.4183 0 16 3.58172 16 8ZM7 8C7 7.44772 7.44772 7 8 7C8.55229 7 9 7.44772 9 8V11C9 11.5523 8.55229 12 8 12C7.44772 12 7 11.5523 7 11V8ZM9 5C9 5.55228 8.55229 6 8 6C7.44772 6 7 5.55228 7 5C7 4.44772 7.44772 4 8 4C8.55229 4 9 4.44772 9 5Z" fill="#0364D3"/>`}}_findSupportedLocaleCode(e){if(e){let t=[`de`,`en`,`es`,`fr`,`it`,`ja`,`ko`,`pt`,`ru`,`zh-CN`,`zh-TW`].find(t=>e.startsWith(t));if(t)return t}return`en`}_validateAttributes(e,t,n){if(this.hasAttribute(t)){let r=this.getAttribute(t);if(!e.find(e=>e===r)){let i=`"${r}" is an invalid input. ${t} can only be one of the following: ${e.join(`, `)}.`;return this.errorMessages.push(i),console.error(i),n}return r}return n}get lang(){let e=this.getAttribute(`lang`);return e&&this._findSupportedLocaleCode(e)?this._findSupportedLocaleCode(e):navigator.language&&this._findSupportedLocaleCode(navigator.language)?this._findSupportedLocaleCode(navigator.language):`en`}set lang(e){this.setAttribute(`lang`,e)}get class(){return this._validateAttributes([`black`,`white`],`class`,null)}set class(e){this.setAttribute(`class`,e??``)}get value(){return this.getAttribute(`value`)}set value(e){this.setAttribute(`value`,e??``)}get data_onepassword_type(){return this._validateAttributes([`login`,`credit-card`,`api-key`],`data-onepassword-type`,null)}set data_onepassword_type(e){this.setAttribute(`data_onepassword_type`,e??``)}get modal_position(){return`top`}set modal_position(e){this.setAttribute(`modal_position`,e)}get visible(){return this.hasAttribute(`visible`)}set visible(e){e?this.setAttribute(`visible`,``):this.removeAttribute(`visible`)}get color_mode(){return this._validateAttributes([`light`,`dark`],`data-theme`,`light`)}set color_mode(e){this.setAttribute(`color_mode`,e)}get hide_call_to_action(){return this.hasAttribute(`hide_call_to_action`)}set hide_call_to_action(e){e?this.setAttribute(`hide_call_to_action`,``):this.removeAttribute(`hide_call_to_action`)}get padding(){return this._validateAttributes([`compact`,`normal`,`none`],`padding`,`normal`)}set padding(e){this.setAttribute(`padding`,e)}static get observedAttributes(){return[`visible`,`modal_position`,`color_mode`,`hide_call_to_action`,`padding`]}attributeChangedCallback(e,t,n){var r,i,a,o,s,c;if(this.shadowRoot&&t!==n)switch(e){case`visible`:case`hide_call_to_action`:typeof n==`string`?(r=this.shadowRoot.querySelector(`.wrapper`))==null||r.setAttribute(e,n):(i=this.shadowRoot.querySelector(`.wrapper`))==null||i.removeAttribute(`visible`);break;case`modal_position`:(a=this.shadowRoot.querySelector(`.wrapper`))==null||a.setAttribute(e,n);break;case`color_mode`:(o=this.shadowRoot.querySelector(`.wrapper`))==null||o.setAttribute(e,n);case`padding`:(s=this.shadowRoot.querySelector(`.wrapper`))==null||s.setAttribute(e,n);break;case`modal_position`:(c=this.shadowRoot.querySelector(`.wrapper`))==null||c.setAttribute(e,n)}}_localize(e){return e}_elementGenerator(e,t,n,r){let i=document.createElement(e);return i.innerHTML=t,i.setAttribute(`aria-hidden`,n.toString()),r&&i.setAttribute(`class`,r),i}_setModalContent(e,t,n,r){let i=this.shadowRoot?.querySelector(`#op-modal-header`),a=this.shadowRoot?.querySelector(`#op-modal-body`);i.innerText=e,a.innerText=``;let o=[];t.forEach(e=>{if(!e.url){let t=document.createTextNode(e.text);a.appendChild(t)}else if(e.url){let t=this._elementGenerator(`a`,`${e.text} `,!0);t.setAttribute(`href`,e.url),t.setAttribute(`tabindex`,`3`),t.setAttribute(`target`,`_blank`),t.setAttribute(`rel`,`noopener noreferrer`),a.appendChild(t)}o.push(e.text)});let s=o.join(` `);n&&this.setAttribute(`hide_call_to_action`,``),i.appendChild(this._elementGenerator(`span`,s,!1,`sr-only`)),r&&((this.shadowRoot?.querySelector(`.onepasswordSaveBtn`)).setAttribute(`title`,s),this.setAttribute(`visible`,``),(this.shadowRoot?.querySelector(`#onepassword-modal`)).focus())}_toggleInfoModal(){let e=this.shadowRoot?.querySelector(`#onepassword-modal`),t=this.shadowRoot?.querySelector(`#close-icon`),n=this.shadowRoot?.querySelector(`#onepassword-info-icon`),r=this.shadowRoot?.querySelector(`.main`);document.body.addEventListener(`click`,e=>{e.target!==this&&this.removeAttribute(`visible`)}),r?.addEventListener(`click`,t=>{let r=t.target;this.hasAttribute(`visible`)&&!e?.contains(r)&&!n?.contains(r)&&this.removeAttribute(`visible`)}),t?.addEventListener(`click`,e=>{this.removeAttribute(`visible`)}),t?.addEventListener(`keyup`,e=>{e.key===`Enter`&&(e.preventDefault(),this.removeAttribute(`visible`),n?.focus())}),n?.addEventListener(`click`,t=>{this._positionModal(),this.setAttribute(`visible`,``),e?.focus()}),n?.addEventListener(`keyup`,t=>{t.key===`Enter`&&(t.preventDefault(),this._positionModal(),this.setAttribute(`visible`,``),e?.focus())})}_positionModal(){let e=(this.shadowRoot?.querySelector(`#onepassword-info-icon`))?.getBoundingClientRect();if(!this.visible){let t=(this.shadowRoot?.querySelector(`#onepassword-modal`))?.getBoundingClientRect();if(t&&e){let n=t.y+t.height;t.y<0||n<0||e.y<140?this.setAttribute(`modal_position`,`bottom`):this.setAttribute(`modal_position`,`top`)}}}_focusTrap(e,t,n,r){let i=this.shadowRoot?.activeElement;i===r&&t===`next`?(e.preventDefault(),n.focus()):i===n&&t===`back`&&(e.preventDefault(),r.focus())}_focusListener(e){let t=(this.shadowRoot?.querySelector(`.wrapper`))?.hasAttribute(`visible`);if(e.key!==`Tab`||!t)return;let n=this.shadowRoot?.querySelector(`#onepassword-modal`),r=this.hasAttribute(`hide_call_to_action`),i=n.querySelector(`#op-modal-cta`),a=i,o=n.querySelector(`#close-icon`);r&&(this.errorMessages.length?this.errorMessages.length&&(a=n.querySelector(`a`)?n.querySelector(`a`):o):(i.removeAttribute(`tabindex`),a=o)),e.shiftKey?this._focusTrap(e,`back`,a,o):this._focusTrap(e,`next`,a,o)}connectedCallback(){this._render(),this._toggleInfoModal(),this.addEventListener(`keydown`,this._focusListener)}disconnectedCallback(){this.removeEventListener(`keydown`,this._focusListener)}_render(){let e=document.createElement(`div`);e.innerHTML=`
      <style>

      span, h3, p {
        font-family: "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "Noto Sans", "Helvetica Neue", "Helvetica", "Arial", sans-serif;
      }
      h3 {
        font-weight: 600;
        font-size: 0.875rem;
      }
      .wrapper {
        flex-direction: column;
        justify-content: space-between;
        position: relative;
      }
      #onepassword-modal {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        padding: 16px;
        width: 299px;
        min-height: 94px;
        background: #FFFFFF;
        border: 1px solid rgba(0, 0, 0, 0.1);
        box-shadow: 0px 5px 10px 1px rgba(0, 0, 0, 0.1);
        border-radius: 12px;
        opacity: 0;
        visibility: hidden;
        transition: visibility 0s linear 0.1s, opacity 0.3s ease;
        position: absolute;
        text-align: left;
        z-index: 10;
      }
      [hide_call_to_action] #onepassword-modal {
        min-height: 50px;
      }
      [hide_call_to_action] #op-modal-cta {
        display: none;
      }
      [modal_position="top"] #onepassword-modal {
        bottom: 64px;
      }
      [modal_position="bottom"] #onepassword-modal {
        top: 64px;
      }
      [visible] #onepassword-modal {
        visibility: visible;
        opacity: 1;
        transition-delay: 0s;
      }
      #onepassword-modal:focus {
        box-shadow: 0px 0px 0px 3px rgb(0 119 255 / 30%), 0px 0px 0px 3px rgb(0 119 255 / 30%);
        outline: none;
      }
      [data-theme="dark"] #onepassword-modal:focus {
        box-shadow: 0px 0px 0px 3px rgb(0 119 255 / 50%), 0px 0px 0px 3px rgb(0 119 255 / 50%);
      }
      [visible] a:focus {
        border-radius: 4px;
        box-shadow: 0px 0px 0px 2px rgb(0 119 255 / 30%), 0px 0px 0px 2px rgb(0 119 255 / 30%);
        outline: none;
      }
      #header {
        width: 100%;
        height: 18px;
        left: 0px;
        top: 0px;
        line-height: 130%;
        color: #000000;
        flex: none;
        order: 0;
        flex-grow: 0;
        margin: 0px 0px;
      }
      #close-icon {
        width: 18px;
        height: 18px;
        border-radius: 24px;
        margin: -4px -4px 0 0;
        order: 1;
      }
      #close-icon:active {
        background: rgba(0, 119, 255, 0.15);
      }
      #close-icon:active path {
        fill: #0364D3;
        fill-opacity: 1;
      }
      #close-icon:focus {
        border: 2px solid rgba(0, 119, 255, 0.35);
        background: transparent;
        margin-top: -5px;
      }
      #close-icon:hover {
        background: rgba(0, 119, 255, 0.15);
      }
      #close-icon:hover path {
        fill: #0364D3;
        fill-opacity: 1;
      }
      #message {
        font-size: 0.8125rem;
        color: #000;
        order: 1;
        width: 100%;
        align-items: flex-start;
        display: flex;
        flex-grow: 1;
        flex-direction: column;
        min-height: calc(100% - 34px);
        padding: 4px 0 0 0;
      }
      #message div:first-child {
        flex-grow: 1;
        align-items: flex-start;
        margin: 0 0 4px 0;
        width: 100%;
      }
      #message a {
        color: #0472ec;
        text-decoration-color: #0472ec;
        padding: 1px;
      }
      #message a:hover {
        color: #0a2d4d;
        text-decoration-color: #0a2d4d;
      }
      #message p {
        margin: 0;
        width: 100%;
        letter-spacing: -0.015em;
      }
      .iconButton {
        cursor: pointer;
        padding: 0;
        background: transparent;
        border: none;
      }
      .iconButton:hover {
        background: rgba(0, 119, 255, 0.15);
        border-radius: 24px;
        outline: none;
      }
      [data-theme="dark"] .iconButton:hover {
        background: rgba(0, 119, 255, 0.5);
      }
      .iconButton:focus {
        border-radius: 24px;
        background: rgba(0, 119, 255, 0.3);
        outline: none;
      }
      [data-theme="dark"] .iconButton:focus {
        background: rgba(0, 119, 255, 0.5);
      }
      [data-theme="light"] .iconButton:focus circle {
        fill: #FFFFFF;
      }
      [data-theme="dark"] #onepassword-info-icon:focus path {
        fill: #FFFFFF;
      }
      #onepassword-icon {
        width: 24px;
        min-width: 24px;
      }
      [data-theme="dark"] [disabled] #onepassword-icon path {
        fill: #bbbbbb;
      }
      #onepassword-info-icon {
        display: inline-flex;
        padding: 4px;
        margin-right: 4px;
      }
      [padding="none"] .main {
        padding: 0px 0;
      }
      [padding="compact"] .main {
        padding: 16px 0;
      }
      .main {
        padding: 24px 0;
      }
      div {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .onepasswordSaveBtn {
        display: flex;
        flex-direction: row;
        align-items: center;
        cursor: pointer;
        margin-right: 5px;
        user-select: none;
        /* 163px equivalent */
        min-width: 10.1875rem;
        /* 165px equivalent */
        max-width: 10.3125rem;
        font-size: 0.83125rem;
      }
      .onepasswordSaveBtn:focus {
        border-radius: 8px;
        box-shadow: 0px 0px 0px 3px rgb(0 119 255 / 30%), 0px 0px 0px 3px rgb(0 119 255 / 30%);
        outline: none;
      }
      .label {
          width: 100%;
          text-align: center;
          color: #fff;
          flex: auto;
          order: 1;
          flex-grow: 0;
          padding: 3px 0px 3px 3px;
          word-break: break-word;
          align-self: center;
          line-height: 1em;
          letter-spacing: -0.1px;
          font-weight: 500;
      }
      .onepasswordSaveBtn {
        padding-bottom: 2px;
        width: auto;
        min-height: 32px;
        left: 0px;
        top: 0px;
        box-sizing: border-box;
        border-radius: 8px;
        border: 1px solid rgba(0, 0, 0, 0.3);
        background: linear-gradient(141.91deg, #0572EC 10.24%, rgba(3, 100, 211, 0.42) 81.93%), #0364D3;
      }
      .onepasswordSaveBtn:hover:enabled {
        background: #0567D5;
      }
      .onepasswordSaveBtn:active:enabled {
        background: #0450A6;
      }
      .black.onepasswordSaveBtn {
        border: 1px solid rgba(255, 255, 255, 0.1);
        background: #333333;
      }
      .black.onepasswordSaveBtn:hover:enabled {
        background: #1A1A1A;
      }
      [data-theme="dark"] .black.onepasswordSaveBtn:hover:enabled {
        background: #2d2d2d;
      }
      .black.onepasswordSaveBtn:active:enabled {
        background: #000000;
      }
      .white.onepasswordSaveBtn {
        background: #F7F7F7;
        border: 1px solid rgba(0, 0, 0, 0.3);
      }
      .white.onepasswordSaveBtn:hover:enabled {
        border: 1px solid rgba(0, 119, 255, 0.6);
        background: #F5FAFF;
      }
      [data-theme="dark"] .white.onepasswordSaveBtn:hover:enabled {
        background: #e7f3ff;
      }
      .white.onepasswordSaveBtn:active:enabled {
        border: 1px solid rgba(0, 0, 0, 0.3);
      }
      .white.onepasswordSaveBtn .label {
        color: #262626;
      }
      .white.onepasswordSaveBtn:enabled #onepassword-icon circle {
        fill: #0572EC;
      }
      .onepasswordSaveBtn:disabled {
        background: rgba(0, 0, 0, 0.06);
        border: 1px solid rgba(0, 0, 0, 0.1);
        box-sizing: border-box;
        border-radius: 8px;
        cursor: not-allowed;
      }
      [data-theme="dark"] .onepasswordSaveBtn:disabled {
        background: #aaaaaa;
      }
      .onepasswordSaveBtn:disabled .label {
        color: rgba(0, 0, 0, 0.5);
      }
      .onepasswordSaveBtn:disabled svg circle {
        fill: rgb(68 68 68 / 20%);
      }

      /* #a11y */
      .sr-only:not(:focus):not(:active) {
        clip: rect(0 0 0 0);
        clip-path: inset(100%);
        height: 1px;
        overflow: hidden;
        position: absolute;
        white-space: nowrap;
        width: 1px;
      }


      </style>

      <div class="wrapper" modal_position=${this.modal_position} data-theme=${this.color_mode} padding=${this.padding}>
        <div id="onepassword-modal" tabindex="2" role="dialog">
        <div id="header">
          <h3 id="op-modal-header">${this._localize(`What's 1Password`)}<span aria-hidden="false" class="sr-only">${this._localize(`1Password is a secure place to keep your passwords, credit cards, and other important items and share them with your family or team.`)}</span></h3>
            <button id="close-icon" class="iconButton" tabindex="4">
              <svg aria-hidden="true" width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 2.83056L2.46898 0.299538C2.0696 -0.0998459 1.42207 -0.0998459 1.02269 0.299538L0.299538 1.02269C-0.0998459 1.42207 -0.0998459 2.0696 0.299538 2.46898L2.83056 5L0.299538 7.53102C-0.0998456 7.9304 -0.0998459 8.57793 0.299538 8.97731L1.02269 9.70046C1.42207 10.0998 2.0696 10.0998 2.46898 9.70046L5 7.16944L7.53102 9.70046C7.9304 10.0998 8.57793 10.0998 8.97731 9.70046L9.70046 8.97731C10.0998 8.57793 10.0998 7.9304 9.70046 7.53102L7.16944 5L9.70046 2.46898C10.0998 2.0696 10.0998 1.42207 9.70046 1.02269L8.97731 0.299538C8.57793 -0.0998459 7.9304 -0.0998459 7.53102 0.299538L5 2.83056Z" fill="black" fill-opacity="0.55"/>
              </svg>
              <span aria-hidden="false" class="sr-only">${this._localize(`Close this modal`)}</span>
            </button>
          </div>
          <div id="message" aria-hidden="true">
            <div><p id="op-modal-body">${this._localize(`1Password is a secure place to keep your passwords, credit cards, and other important items and share them with your family or team.`)}</p></div>
          <div><p><a id="op-modal-cta" tabindex="3" href=${this.ctaUrls[this.lang]} target="_blank" rel="noopener noreferrer">${this._localize(`Sign up for free`)}</a></p></div>
          </div>
        </div>

        <div class="main">
          <button
            class="${this.class?this.class:``} onepasswordSaveBtn"
            tabindex="1"
            disabled
            data-onepassword-save-button
            data-onepassword-save-request
            value=${this.value}
            data-onepassword-type=${this.data_onepassword_type}
            id=${this.internalId}
            >
            <svg id="onepassword-icon" aria-hidden="true" width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12.5" r="10"></circle>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M12 21.5C6.94409 21.5 2.84547 17.4707 2.84547 12.5C2.84547 7.52943 6.94409 3.5 12 3.5C17.0559 3.5 21.1545 7.52943 21.1545 12.5C21.1545 17.4707 17.0559 21.5 12 21.5ZM19.4906 12.5009C19.4906 8.43408 16.1371 5.13724 12.0005 5.13724C7.8639 5.13724 4.51044 8.43408 4.51044 12.5009C4.51044 16.5678 7.8639 19.8645 12.0005 19.8645C16.1371 19.8645 19.4906 16.5678 19.4906 12.5009Z" fill="white"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M17.493 12.5369C17.493 9.51835 15.0338 7.10065 12.0372 7.10065C8.96681 7.10065 6.5076 9.51835 6.5076 12.5369C6.5076 15.4831 8.96681 17.9006 12.0372 17.9006C15.0338 17.9006 17.493 15.4831 17.493 12.5369ZM13.3321 9.04622C13.3321 8.78466 13.142 8.57262 12.9076 8.57262H11.0934C10.859 8.57262 10.6689 8.78466 10.6689 9.04622V10.8016C10.6689 10.8853 10.6988 10.9656 10.7518 11.0248L11.0171 11.3208C11.1276 11.4441 11.1276 11.644 11.0171 11.7673L10.7518 12.0633C10.6988 12.1225 10.6689 12.2028 10.6689 12.2866V15.9536C10.6689 16.2151 10.859 16.4272 11.0934 16.4272H12.9076C13.142 16.4272 13.3321 16.2151 13.3321 15.9536V14.1982C13.3321 14.1145 13.3023 14.0342 13.2492 13.975L12.9839 13.679C12.8734 13.5557 12.8734 13.3558 12.9839 13.2325L13.2492 12.9365C13.3023 12.8773 13.3321 12.7969 13.3321 12.7132V9.04622Z" fill="white"/>
            </svg>

            <span class="label">${this._localize(`Save in 1Password`)}</span>
          </button>

          <button id="onepassword-info-icon" class="iconButton" tabindex="1">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="8" cy="8" r="7"></circle>
              ${this._infoIconSvg(this.color_mode)}
            </svg>
            <span aria-hidden="false" class="sr-only">${this._localize(`Click to learn more about 1Password`)}</span>
          </button>

        </div>

      </div>
    `,this.attachShadow({mode:`open`}).appendChild(e)}},`customElements`in window&&customElements.define(`onepassword-save-button`,N)})))()}function ce(e){return oe({title:e.title,fields:[{autocomplete:`username`,value:e.username},{autocomplete:`new-password`,value:e.code}],notes:e.notes,urls:[e.url]})}function F(){return(F=e((()=>{P()})))()}function le(e,t,n){let r=document.createElement(`onepassword-save-button`),i=ce(t);if(r.setAttribute(`data-onepassword-type`,`login`),!i)throw Error(`1Password kit encoding failed`);r.setAttribute(`value`,i),r.setAttribute(`padding`,`none`),r.setAttribute(`lang`,document.documentElement.lang||`en`),r.setAttribute(`data-theme`,document.documentElement.dataset.themeMode||`light`),e.append(r);let a=new MutationObserver(e=>{for(let{target:t}of e)t instanceof HTMLButtonElement&&t.hasAttribute(`data-onepassword-save-button`)&&n(!t.disabled)});return r.shadowRoot&&a.observe(r.shadowRoot,{attributes:!0,attributeFilter:[`disabled`],subtree:!0}),ae(),n(!1),()=>{a.disconnect(),r.removeAttribute(`value`);let e=r.shadowRoot;if(e){let t=document.createTreeWalker(e,NodeFilter.SHOW_ELEMENT);for(let e=t.nextNode();e;e=t.nextNode())e instanceof HTMLButtonElement&&(e.value=``,e.removeAttribute(`value`),e.disabled=!0)}r.remove()}}function I(){return(I=e((()=>{P(),F()})))()}function L(e){let[t,n]=_(!1),r;D(()=>{let t=j(e.details.hostname),i=`https://${e.details.hostname}`;return le(r,{title:d(`openclawId.kitAccountFallback`,{name:t}),username:e.accountEmail||d(`openclawId.kitAccountFallback`,{name:t}),code:e.details.kit.text,url:i,notes:d(`openclawId.kitOnePasswordNotes`,{url:i,id:e.details.kit.rootFingerprint})},n)});var i=R(),a=i.firstChild,o=a.nextSibling;return w(()=>e=>r=e,a),b(o,()=>d(`openclawId.kitOtherPasswordManagers`)),C(()=>!t(),e=>{S(i,`hidden`,e)}),i}var R;function z(){return(z=e((()=>{E(),g(),I(),l(),R=O(`<div class=secret-reveal__body><div></div><p class=secret-reveal__note>`)})))()}function ue(e){let n=!1,r=new MessageChannel;return D(()=>{let i=t(r.port1,`message`,()=>e.onContinue(),{once:!0});return r.port1.start(),()=>{n=!0,i(),r.port1.close(),r.port2.close()}}),[v(L,{get details(){return e.details},get accountEmail(){return e.accountEmail}}),(()=>{var t=H();return t.addEventListener(`submit`,t=>{t.preventDefault(),!n&&e.saved&&(n=!0,r.port2.postMessage(null))}),b(t,()=>e.children),C(()=>d(`openclawId.kitTitle`),e=>{S(t,`aria-label`,e)}),t})()]}function B(e){let t;D(()=>()=>{t.value=``,t.defaultValue=``});var n=U(),r=n.firstChild,i=r.nextSibling;return b(r,()=>d(`openclawId.kitAccount`)),w(()=>e=>t=e,i),C(()=>e.accountEmail||d(`openclawId.kitAccountFallback`,{name:j(e.hostname)}),e=>{i.value=e??``}),n}function V(e){let[t,n]=_(!1),r;D(()=>()=>{r.value=``,r.defaultValue=``,r.type=`password`});var i=W(),a=i.firstChild,o=a.nextSibling,s=o.firstChild,c=s.nextSibling,l=o.nextSibling;return b(a,()=>d(`openclawId.kitRecoveryCode`)),w(()=>e=>r=e,s),c._$$click=()=>n(e=>!e),b(c,()=>d(t()?`openclawId.kitHideCode`:`openclawId.kitShowCode`)),b(l,()=>d(`openclawId.kitPasswordManagerHint`)),C(()=>({e:t()?`text`:`password`,t:e.code,a:y()}),({e,t,a:n},r)=>{e!==r?.e&&S(s,`type`,e),t===r?.t&&n||ee(s,`value`,t)}),i}var H,U,W;function G(){return(G=e((()=>{E(),g(),ne(),l(),z(),H=O(`<form id=openclaw-recovery-kit name=openclaw-recovery-kit>`),U=O(`<label class=oc-dialog__row><span class=oc-dialog__row-label></span><input id=openclaw-recovery-kit-username class=openclaw-id-kit__account name=username type=text autocomplete=username readonly>`),W=O(`<div class=field><label for=openclaw-recovery-kit-password></label><div class=row><input id=openclaw-recovery-kit-password name=password class="settings-input secret-reveal__code openclaw-id-kit__secret"autocomplete=new-password readonly spellcheck=false><button type=button class="btn btn--sm"aria-controls=openclaw-recovery-kit-password></button></div><p class=muted>`),n(te),T([`click`])})))()}function K(e){return e.subject?ie({...e.subject,code:e.kit.text,kitId:e.kit.rootFingerprint,account:e.owner,hostname:e.hostname,createdAt:e.createdAt}):[`OpenClaw Recovery Kit`,``,`Recovery code: ${e.kit.text}`,`Recovery kit ID: ${e.kit.rootFingerprint}`,...e.owner?[`Owner: ${e.owner}`]:[],`Created: ${e.createdAt.toISOString().slice(0,10)}`,`First claw: https://${e.hostname}`,``,`Anyone with this kit can control the claws it protects. Never share it or read it to anyone.`]}function de(e){return e.subject?K(e).join(`
`):e.kit.text}function fe(e){let t=e.createdAt.toISOString().slice(0,10);m(e.subject?`${e.hostname}-recovery-${t}-${e.kit.rootFingerprint}.txt`:`openclaw-recovery-kit.txt`,`${K(e).join(`
`)}\n`)}function pe(e){let t=s({popup:!0});if(!t)return!1;let n=t.document;n.title=`OpenClaw Recovery Kit`;let r=n.createElement(`main`);r.style.cssText=`font: 14px/1.6 system-ui, sans-serif; padding: 32px; max-width: 560px`;for(let t of K(e)){let e=n.createElement(`p`);e.style.margin=`0 0 6px`,e.textContent=t||`\xA0`,r.append(e)}return n.body.replaceChildren(r),t.focus(),t.print(),!0}function q(){return(q=e((()=>{A(),c()})))()}function me(e){let t,[n,r]=_(!1),[o,s]=_(!1),c=async(e,t)=>{try{await e()?t?.():f({severity:`error`,message:d(`openclawId.kitActionUnavailable`)})}catch(e){f({severity:`error`,message:k(e,`saveKit`).message})}};return[(()=>{var t=J(),n=t.firstChild,r=n.firstChild,i=r.firstChild,a=i.nextSibling,o=r.nextSibling,s=o.firstChild,c=s.nextSibling,l=o.nextSibling.firstChild,u=l.nextSibling;return b(t,v(V,{get code(){return e.details.kit.text}}),n),b(n,v(B,{get accountEmail(){return e.accountEmail},get hostname(){return e.details.hostname}}),r),b(i,()=>d(`openclawId.kitOwnerFingerprint`)),b(a,()=>e.details.kit.rootFingerprint),b(s,()=>d(`openclawId.kitClaw`)),b(c,()=>e.details.hostname,null),b(l,()=>d(`openclawId.kitCreated`)),b(u,()=>e.details.createdAt.toLocaleDateString()),t})(),(()=>{var e=Y();return b(e,()=>d(`openclawId.kitWarning`)),e})(),(()=>{var l=X(),u=l.firstChild,f=u.firstChild,p=f.nextSibling,m=u.nextSibling,h=m.firstChild,g=h.nextSibling,_=m.nextSibling,y=_.firstChild;return u._$$click=()=>void c(()=>(fe(e.details),!0),()=>r(!0)),b(u,(()=>{var e=x(()=>!!n());return()=>e()?(()=>{var e=Q();return b(e,v(a,{name:`check`})),e})():void 0})(),f),b(u,()=>d(`openclawId.downloadKit`),p),m._$$click=()=>void c(()=>pe(e.details),()=>s(!0)),b(m,(()=>{var e=x(()=>!!o());return()=>e()?(()=>{var e=Q();return b(e,v(a,{name:`check`})),e})():void 0})(),h),b(m,()=>d(`openclawId.printKit`),g),_._$$click=n=>void c(()=>i(n,de(e.details),d(`common.copy`),{label:t})),w(()=>e=>t=e,y),b(y,()=>d(`common.copy`)),l})(),(()=>{var t=Z(),n=t.firstChild;return b(t,v(p,{get checked(){return e.saved},onChange:t=>e.onSaved(t.currentTarget.checked)}),n),b(n,()=>d(`openclawId.kitSaved`)),t})()]}var J,Y,X,Z,Q;function $(){return($=e((()=>{E(),g(),q(),re(),l(),r(),o(),h(),u(),G(),J=O(`<div class=openclaw-id-kit><div class=oc-dialog__rows><div class=oc-dialog__row><span class=oc-dialog__row-label></span><span></span></div><div class=oc-dialog__row><span class=oc-dialog__row-label></span><span>https://</span></div><div class=oc-dialog__row><span class=oc-dialog__row-label></span><span>`),Y=O(`<p class=openclaw-id-kit__warning>`),X=O(`<div class=openclaw-id-kit__actions><button type=button class="btn btn--sm"><!><!></button><button type=button class="btn btn--sm"><!><!></button><button type=button class="btn btn--sm"><span>`),Z=O(`<label class="field checkbox openclaw-id-kit__saved"><span>`),Q=O(`<span class=openclaw-id-kit__exported>`),T([`click`])})))()}export{G as i,$ as n,ue as r,me as t};
//# sourceMappingURL=recovery-kit-panel-C5FCJoBJ.js.map