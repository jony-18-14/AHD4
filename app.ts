// --- 1. Definición de Interfaz ---
interface IKaiju {
  name: string;
  category: string;
  powerLevel: number;
  image: string;
}

// --- 2. Clase Base (POO) ---
class KaijuEntity implements IKaiju {
  constructor(
    public name: string,
    public category: string,
    public powerLevel: number,
    public image: string
  ) {}

  public getSummary(): string {
    return `${this.name} es un kaiju de categoría ${this.category} con nivel de poder ${this.powerLevel}.`;
  }
}

// --- 3. Clase Gestora utilizando Principios de POO ---
class KaijuManager {
  private kaijus: KaijuEntity[] = [];

  constructor() {
    // Datos iniciales de prueba
    this.kaijus.push(
      new KaijuEntity("Godzilla", "Titán Alfa", 98, "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=400"),
      new KaijuEntity("Ghidorah", "Amenaza Extaplanetaria", 100, "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400")
    );
  }

  public addKaiju(kaiju: KaijuEntity): void {
    this.kaijus.push(kaiju);
  }

  public getKaijus(): KaijuEntity[] {
    return this.kaijus;
  }

  public filterKaijus(term: string): KaijuEntity[] {
    return this.kaijus.filter(k => 
      k.name.toLowerCase().includes(term.toLowerCase()) || 
      k.category.toLowerCase().includes(term.toLowerCase())
    );
  }
}

// --- 4. Controlador de la Interfaz y Eventos ---
class AppUI {
  private manager = new KaijuManager();
  private gridElement = document.getElementById("kaiju-grid") as HTMLElement;
  private formElement = document.getElementById("kaiju-form") as HTMLFormElement;
  private searchElement = document.getElementById("search") as HTMLInputElement;

  constructor() {
    this.initListeners();
    this.render(this.manager.getKaijus());
  }

  private render(kaijus: KaijuEntity[]): void {
    this.gridElement.innerHTML = "";
    kaijus.forEach(k => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <img src="${k.image}" alt="${k.name}">
        <h3>${k.name}</h3>
        <p><span class="badge">${k.category}</span></p>
        <p style="margin-top: 5px;">Poder: ${k.powerLevel}/100</p>
      `;
      this.gridElement.appendChild(card);
    });
  }

  private initListeners(): void {
    // Evento para el formulario (Crear nuevo objeto mediante POO)
    this.formElement.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (document.getElementById("name") as HTMLInputElement).value;
      const category = (document.getElementById("category") as HTMLInputElement).value;
      const powerLevel = Number((document.getElementById("powerLevel") as HTMLInputElement).value);
      const image = (document.getElementById("image") as HTMLInputElement).value;

      const newKaiju = new KaijuEntity(name, category, powerLevel, image);
      this.manager.addKaiju(newKaiju);
      this.render(this.manager.getKaijus());
      this.formElement.reset();
    });

    // Evento para el buscador en tiempo real
    this.searchElement.addEventListener("input", () => {
      const term = this.searchElement.value;
      const filtered = this.manager.filterKaijus(term);
      this.render(filtered);
    });
  }
}

// Inicializar la aplicación al cargar la ventana
window.addEventListener("DOMContentLoaded", () => {
  new AppUI();
});