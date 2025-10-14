export class Navbar extends HTMLElement {
            constructor() {
                super();
            }
            connectedCallback() {
                this.render();
                this.setupEventListeners();
            }
            getRotationDegrees(element) {
                const style = window.getComputedStyle(element);
                const transform = style.getPropertyValue("transform");

                if (transform === "none") return 0;

                const values = transform.split("(")[1].split(")")[0].split(",");
                const a = values[0];
                const b = values[1];
                let angle = Math.round(Math.atan2(b, a) * (180 / Math.PI));

                return (angle < 0 ? angle + 360 : angle);
            }

            setupEventListeners() {
                const menuBtn = document.querySelector("nav button");
                const menu = document.getElementById("menu");
                menuBtn.addEventListener("click", () => {
                menu.classList.toggle("hidden");
                if (getRotationDegrees(menuBtn) === 90) {
                    menuBtn.style.transition = "0.5s";
                    menuBtn.style.transform = "rotateZ(0deg)";
                    menuBtn.classList.remove("bg-gray-800");
                    menuBtn.classList.remove("p-3");
                    menuBtn.classList.remove("rounded-4xl");
                } else {
                    menuBtn.style.transition = "0.5s";
                    menuBtn.style.transform = "rotateZ(90deg)";
                    menuBtn.classList.add("bg-gray-800");
                    menuBtn.classList.add("p-3");
                    menuBtn.classList.add("rounded-4xl");
                }
                });
            }
            render() {
                this.innerHTML = `
                     <nav class="w-screen z-50 bg-purple-900 p-4 text-white px-5 py-0 flex items-center justify-between">
                        <img src="https://i.ibb.co/DPd5jCC6/Logoautomotrizfinal.png" alt="" class ="w-32">
                        <div class="text-xl font-bold"></div>
                        <button class="md:hidden block text-2xl">☰</button>
                        <ul id="menu" class="hidden flex-col space-y-3 absolute top-17 left-5/8 p-6 m-1.5 w-auto bg-purple-800
                        md:flex md:flex-row md:space-x-2 md:space-y-0 md:static md:bg-transparent md:w-auto md:p-0 md:m-0 md:mr-10">
                        <li><a href="/" class="text-black mb:text-gray-200 pr-10 font-slab text-3xl hover:text-4xl duration-200 ease-in hover:text-black active:text-orange-300 active:bg-gray-500 active:rounded-full active:p-2">INICIO</a></li>
                        <li><a href="#" class="text-black mb:text-gray-200 mb:pl-10 pr-10 font-slab text-3xl hover:text-4xl duration-200 ease-in hover:text-black active:text-orange-300 active:bg-gray-500 active:rounded-full active:p-2">SERVICIOS</a></li>
                        <li><a href="/pages/login.html" class="text-black mb:text-gray-200 mb:pl-10 pr-10 font-slab text-3xl hover:text-4xl duration-200 ease-in hover:text-black active:text-orange-300 active:bg-gray-500 active:rounded-full active:p-2">LOGIN</a></li>
                        </ul>
                    </nav>
                `;
            }
}