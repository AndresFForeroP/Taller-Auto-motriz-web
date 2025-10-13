import {Navbar} from "./nav-bar";

customElements.define('nav-bar', Navbar);

const tabs = document.querySelectorAll('.tab-btn');
const contents = document.querySelectorAll('.tab-content');
tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => {
        t.classList.remove('bg-white', 'text-text');
        t.classList.add('bg-buttonsbg', 'text-white');
        });
        contents.forEach(c => c.classList.add('hidden'));
        tab.classList.remove('bg-buttonsbg', 'text-white');
        tab.classList.add('bg-white', 'text-text');
        const contentId = tab.dataset.tab;
        document.getElementById(contentId).classList.remove('hidden');
    });
});