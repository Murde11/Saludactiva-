// Datos del generador de dieta personalizada para Colombia (D1 y Ara).
//
// PRECIOS DE REFERENCIA (COP, 2025–2026): son valores típicos orientativos y
// cambian según la ciudad, la tienda y la fecha. No se obtienen de scraping.
// Para actualizar un alimento: `packPrice` = precio del paquete y
// `portionsPerPack` = porciones comestibles que rinde ese paquete.
// Los macronutrientes son por UNA porción (ver campo `portion`).
//
// `portionsPerPack` se usa para la lista de compras (se redondea hacia arriba
// a paquetes completos) y para el costo estimado. `qtyStep`, `min` y `max`
// limitan las raciones al escalar un plato.
export const DIET_DATA = {
  updated: '2026-12-31',
  currency: 'COP',
  stores: ['D1', 'Ara'],
  foods: [
    // --- Proteínas ---
    { id: 'pollo', name: 'Pechuga de pollo', store: 'D1', group: 'proteina', portion: '150 g crudas', kcal: 165, prot: 31, carb: 0, fat: 3.6, pack: 'Bandeja 500 g', packPrice: 13900, portionsPerPack: 3.33, qtyStep: 0.5, min: 0.5, max: 3, tags: ['sin-lactosa', 'sin-gluten'] },
    { id: 'huevo', name: 'Huevo rojo AA', store: 'D1', group: 'proteina', portion: '1 unidad (50 g)', kcal: 72, prot: 6.3, carb: 0.4, fat: 4.8, pack: 'Bandeja x 12', packPrice: 8900, portionsPerPack: 12, qtyStep: 1, min: 1, max: 5, tags: ['vegetariano', 'sin-lactosa', 'sin-gluten'] },
    { id: 'atun', name: 'Atún en agua', store: 'Ara', group: 'proteina', portion: '1 lata escurrida (120 g)', kcal: 130, prot: 28, carb: 0, fat: 1.5, pack: 'Lata 160 g', packPrice: 6500, portionsPerPack: 1, qtyStep: 1, min: 1, max: 2, tags: ['sin-lactosa', 'sin-gluten'] },
    { id: 'carne', name: 'Carne de res magra', store: 'D1', group: 'proteina', portion: '150 g crudas', kcal: 210, prot: 30, carb: 0, fat: 9, pack: 'Bandeja 500 g', packPrice: 18900, portionsPerPack: 3.33, qtyStep: 0.5, min: 0.5, max: 3, tags: ['sin-lactosa', 'sin-gluten'] },
    { id: 'tilapia', name: 'Filete de tilapia', store: 'Ara', group: 'proteina', portion: '150 g', kcal: 195, prot: 30, carb: 0, fat: 8, pack: 'Bandeja 500 g', packPrice: 17900, portionsPerPack: 3.33, qtyStep: 0.5, min: 0.5, max: 3, tags: ['sin-lactosa', 'sin-gluten'] },
    { id: 'higado', name: 'Hígado de pollo', store: 'D1', group: 'proteina', portion: '150 g', kcal: 190, prot: 26, carb: 1, fat: 9, pack: 'Bandeja 500 g', packPrice: 9500, portionsPerPack: 3.33, qtyStep: 0.5, min: 0.5, max: 2.5, tags: ['sin-lactosa', 'sin-gluten'] },
    { id: 'lentejas', name: 'Lentejas cocidas', store: 'D1', group: 'proteina', portion: '1 taza (200 g)', kcal: 230, prot: 18, carb: 40, fat: 0.8, pack: 'Bolsa 500 g (rinde ~6 tazas)', packPrice: 4900, portionsPerPack: 6, qtyStep: 0.25, min: 0.5, max: 3, tags: ['vegetariano', 'sin-lactosa', 'vegano', 'sin-gluten'] },
    { id: 'frijoles', name: 'Fríjoles cocidos', store: 'D1', group: 'proteina', portion: '1 taza (200 g)', kcal: 245, prot: 16, carb: 45, fat: 1, pack: 'Bolsa 500 g (rinde ~6 tazas)', packPrice: 7200, portionsPerPack: 6, qtyStep: 0.25, min: 0.5, max: 3, tags: ['vegetariano', 'sin-lactosa', 'vegano', 'sin-gluten'] },
    { id: 'garbanzos', name: 'Garbanzos cocidos', store: 'Ara', group: 'proteina', portion: '1 taza (200 g)', kcal: 270, prot: 15, carb: 45, fat: 4.3, pack: 'Bolsa 500 g (rinde ~6 tazas)', packPrice: 6800, portionsPerPack: 6, qtyStep: 0.25, min: 0.5, max: 3, tags: ['vegetariano', 'sin-lactosa', 'vegano', 'sin-gluten'] },
    { id: 'soya', name: 'Soya texturizada hidratada', store: 'Ara', group: 'proteina', portion: '1 taza (200 g hidratada)', kcal: 170, prot: 26, carb: 8, fat: 2, pack: 'Bolsa 500 g seca (rinde ~7,5 tazas)', packPrice: 7500, portionsPerPack: 7.5, qtyStep: 0.25, min: 0.5, max: 3, tags: ['vegetariano', 'sin-lactosa', 'vegano'] },
    { id: 'queso', name: 'Queso campesino', store: 'D1', group: 'proteina', portion: '1 tajada (40 g)', kcal: 120, prot: 7, carb: 1, fat: 9.5, pack: 'Bloque 500 g', packPrice: 11900, portionsPerPack: 12.5, qtyStep: 0.5, min: 0.5, max: 4, tags: ['vegetariano', 'sin-gluten'] },
    // --- Lácteos ---
    { id: 'yogurt', name: 'Yogurt natural', store: 'Ara', group: 'lacteo', portion: '1 vaso (150 g)', kcal: 95, prot: 5, carb: 7, fat: 5, pack: 'Botella 1000 g', packPrice: 6500, portionsPerPack: 6.67, qtyStep: 0.5, min: 0.5, max: 3, tags: ['vegetariano', 'sin-gluten'] },
    { id: 'leche', name: 'Leche entera', store: 'D1', group: 'lacteo', portion: '1 vaso (250 ml)', kcal: 155, prot: 8, carb: 12, fat: 8.5, pack: 'Bolsa 1 L (4 vasos)', packPrice: 4200, portionsPerPack: 4, qtyStep: 0.5, min: 0.5, max: 2, tags: ['vegetariano', 'sin-gluten'] },
    // --- Carbohidratos ---
    { id: 'arroz', name: 'Arroz blanco cocido', store: 'D1', group: 'carbo', portion: '1 taza (200 g)', kcal: 260, prot: 5.4, carb: 56, fat: 0.6, pack: 'Bolsa 1000 g (rinde ~12 tazas)', packPrice: 4200, portionsPerPack: 12, qtyStep: 0.25, min: 0.25, max: 3, tags: ['vegetariano', 'sin-lactosa', 'vegano', 'sin-gluten'] },
    { id: 'arepa', name: 'Arepa de maíz blanca', store: 'D1', group: 'carbo', portion: '1 unidad (100 g)', kcal: 220, prot: 5, carb: 46, fat: 1.5, pack: 'Paquete x 5', packPrice: 4500, portionsPerPack: 5, qtyStep: 1, min: 0.5, max: 3, tags: ['vegetariano', 'sin-lactosa', 'vegano', 'sin-gluten'] },
    { id: 'platano', name: 'Plátano maduro', store: 'D1', group: 'carbo', portion: '1 unidad mediana (150 g)', kcal: 180, prot: 2, carb: 45, fat: 0.5, pack: 'Kilo (~4 unidades)', packPrice: 3500, portionsPerPack: 4, qtyStep: 0.5, min: 0.25, max: 3, tags: ['vegetariano', 'sin-lactosa', 'vegano', 'sin-gluten'] },
    { id: 'yuca', name: 'Yuca cocida', store: 'Ara', group: 'carbo', portion: '150 g', kcal: 190, prot: 1.5, carb: 45, fat: 0.3, pack: 'Kilo (~6 porciones)', packPrice: 4200, portionsPerPack: 6, qtyStep: 0.5, min: 0.25, max: 3, tags: ['vegetariano', 'sin-lactosa', 'vegano', 'sin-gluten'] },
    { id: 'papa', name: 'Papa criolla cocida', store: 'D1', group: 'carbo', portion: '1 taza (150 g)', kcal: 120, prot: 3, carb: 27, fat: 0.5, pack: 'Bolsa 1000 g (~6 porciones)', packPrice: 3800, portionsPerPack: 6, qtyStep: 0.5, min: 0.25, max: 3, tags: ['vegetariano', 'sin-lactosa', 'vegano', 'sin-gluten'] },
    { id: 'pasta', name: 'Pasta cocida', store: 'D1', group: 'carbo', portion: '1 taza cocida (200 g)', kcal: 250, prot: 8, carb: 50, fat: 1.2, pack: 'Paquete 500 g (rinde ~4,5 tazas)', packPrice: 3900, portionsPerPack: 4.5, qtyStep: 0.25, min: 0.25, max: 3, tags: ['vegetariano', 'sin-lactosa', 'vegano'] },
    { id: 'pan', name: 'Pan tajado', store: 'Ara', group: 'carbo', portion: '2 tajadas (50 g)', kcal: 130, prot: 4, carb: 25, fat: 1.5, pack: 'Paquete 500 g (10 porciones)', packPrice: 5200, portionsPerPack: 10, qtyStep: 0.5, min: 0.5, max: 3, tags: ['vegetariano', 'sin-lactosa', 'vegano'] },
    { id: 'avena', name: 'Avena en hojuelas', store: 'D1', group: 'carbo', portion: '1/2 taza en seco (40 g)', kcal: 150, prot: 5, carb: 27, fat: 3, pack: 'Bolsa 500 g (12 porciones)', packPrice: 5800, portionsPerPack: 12, qtyStep: 0.25, min: 0.25, max: 3, tags: ['vegetariano', 'sin-lactosa', 'vegano'] },
    { id: 'mazorca', name: 'Mazorca de maíz', store: 'Ara', group: 'carbo', portion: '1/2 mazorca (150 g)', kcal: 150, prot: 5, carb: 30, fat: 2, pack: 'Unidad x 3 mazorcas', packPrice: 4500, portionsPerPack: 6, qtyStep: 0.5, min: 0.5, max: 3, tags: ['vegetariano', 'sin-lactosa', 'vegano', 'sin-gluten'] },
    // --- Grasas ---
    { id: 'aceite', name: 'Aceite vegetal', store: 'D1', group: 'grasa', portion: '1 cucharada (15 ml)', kcal: 120, prot: 0, carb: 0, fat: 13.5, pack: 'Botella 1000 ml (66 cucharadas)', packPrice: 9800, portionsPerPack: 66, qtyStep: 0.25, min: 0.25, max: 2, tags: ['vegetariano', 'sin-lactosa', 'vegano'] },
    { id: 'aguacate', name: 'Aguacate', store: 'Ara', group: 'grasa', portion: '1/4 de unidad (50 g)', kcal: 80, prot: 1, carb: 4, fat: 7, pack: 'Unidad (~4 porciones)', packPrice: 4500, portionsPerPack: 4, qtyStep: 0.5, min: 0.5, max: 3, tags: ['vegetariano', 'sin-lactosa', 'vegano', 'sin-gluten'] },
    { id: 'mani', name: 'Maní tostado', store: 'D1', group: 'grasa', portion: '1 puñado (30 g)', kcal: 170, prot: 7, carb: 6, fat: 14, pack: 'Bolsa 200 g (6 porciones)', packPrice: 5200, portionsPerPack: 6, qtyStep: 0.5, min: 0.25, max: 3, tags: ['vegetariano', 'sin-lactosa', 'vegano', 'sin-gluten'] },
    // --- Verduras ---
    { id: 'tomate', name: 'Tomate chonto', store: 'D1', group: 'verdura', portion: '1 unidad mediana (100 g)', kcal: 18, prot: 0.9, carb: 4, fat: 0.2, pack: 'Kilo (~8 unidades)', packPrice: 4200, portionsPerPack: 8, qtyStep: 0.5, min: 0.5, max: 3, tags: ['vegetariano', 'sin-lactosa', 'vegano', 'sin-gluten'] },
    { id: 'cebolla', name: 'Cebolla cabezona', store: 'D1', group: 'verdura', portion: '1/2 unidad (50 g)', kcal: 20, prot: 0.5, carb: 4.5, fat: 0, pack: 'Kilo (~20 porciones)', packPrice: 3900, portionsPerPack: 20, qtyStep: 0.5, min: 0.5, max: 3, tags: ['vegetariano', 'sin-lactosa', 'vegano', 'sin-gluten'] },
    { id: 'zanahoria', name: 'Zanahoria', store: 'D1', group: 'verdura', portion: '1 unidad (80 g)', kcal: 35, prot: 0.7, carb: 8, fat: 0.2, pack: 'Kilo (~10 unidades)', packPrice: 3200, portionsPerPack: 10, qtyStep: 0.5, min: 0.5, max: 3, tags: ['vegetariano', 'sin-lactosa', 'vegano', 'sin-gluten'] },
    { id: 'repollo', name: 'Repollo', store: 'Ara', group: 'verdura', portion: '1 taza picada (70 g)', kcal: 18, prot: 0.9, carb: 4, fat: 0.1, pack: 'Unidad (~14 porciones)', packPrice: 3500, portionsPerPack: 14, qtyStep: 0.5, min: 0.5, max: 4, tags: ['vegetariano', 'sin-lactosa', 'vegano', 'sin-gluten'] },
    { id: 'espinaca', name: 'Espinaca', store: 'D1', group: 'verdura', portion: '1 taza (30 g)', kcal: 7, prot: 0.9, carb: 1.1, fat: 0.1, pack: 'Manojo 250 g (~8 porciones)', packPrice: 2500, portionsPerPack: 8, qtyStep: 0.5, min: 0.5, max: 4, tags: ['vegetariano', 'sin-lactosa', 'vegano', 'sin-gluten'] },
    { id: 'habichuela', name: 'Habichuela', store: 'D1', group: 'verdura', portion: '1 taza (100 g)', kcal: 31, prot: 1.8, carb: 7, fat: 0.2, pack: 'Kilo (~10 porciones)', packPrice: 5500, portionsPerPack: 10, qtyStep: 0.5, min: 0.5, max: 3, tags: ['vegetariano', 'sin-lactosa', 'vegano', 'sin-gluten'] },
    { id: 'pepino', name: 'Pepino', store: 'D1', group: 'verdura', portion: '1 taza (100 g)', kcal: 15, prot: 0.7, carb: 3.6, fat: 0.1, pack: 'Kilo (~6 porciones)', packPrice: 3500, portionsPerPack: 6, qtyStep: 0.5, min: 0.5, max: 3, tags: ['vegetariano', 'sin-lactosa', 'vegano', 'sin-gluten'] },
    { id: 'arvejas', name: 'Arvejas verdes cocidas', store: 'D1', group: 'verdura', portion: '1/2 taza (80 g)', kcal: 60, prot: 4, carb: 10, fat: 0.3, pack: 'Bolsa 500 g (rinde ~12 porciones)', packPrice: 6500, portionsPerPack: 12, qtyStep: 0.5, min: 0.5, max: 3, tags: ['vegetariano', 'sin-lactosa', 'vegano', 'sin-gluten'] },
    // --- Frutas ---
    { id: 'banano', name: 'Banano', store: 'D1', group: 'fruta', portion: '1 unidad mediana (120 g)', kcal: 105, prot: 1.3, carb: 27, fat: 0.4, pack: 'Kilo (~8 unidades)', packPrice: 3200, portionsPerPack: 8, qtyStep: 1, min: 1, max: 3, tags: ['vegetariano', 'sin-lactosa', 'vegano', 'sin-gluten'] },
    { id: 'papaya', name: 'Papaya picada', store: 'Ara', group: 'fruta', portion: '1 taza (150 g)', kcal: 60, prot: 0.9, carb: 15, fat: 0.2, pack: 'Unidad pequeña (~10 tazas)', packPrice: 4500, portionsPerPack: 10, qtyStep: 0.5, min: 0.5, max: 3, tags: ['vegetariano', 'sin-lactosa', 'vegano', 'sin-gluten'] },
    { id: 'naranja', name: 'Naranja', store: 'D1', group: 'fruta', portion: '1 unidad (150 g)', kcal: 70, prot: 1.3, carb: 17, fat: 0.2, pack: 'Kilo (~6 unidades)', packPrice: 4200, portionsPerPack: 6, qtyStep: 1, min: 1, max: 3, tags: ['vegetariano', 'sin-lactosa', 'vegano', 'sin-gluten'] },
    { id: 'mora', name: 'Mora', store: 'Ara', group: 'fruta', portion: '1 taza (100 g)', kcal: 45, prot: 1.3, carb: 10, fat: 0.5, pack: 'Bolsa 500 g (5 porciones)', packPrice: 6800, portionsPerPack: 5, qtyStep: 0.5, min: 0.5, max: 3, tags: ['vegetariano', 'sin-lactosa', 'vegano', 'sin-gluten'] },
    { id: 'limon', name: 'Limón', store: 'D1', group: 'fruta', portion: '1 unidad (50 g)', kcal: 15, prot: 0.2, carb: 5, fat: 0.1, pack: 'Kilo (~20 unidades)', packPrice: 4500, portionsPerPack: 20, qtyStep: 1, min: 1, max: 3, tags: ['vegetariano', 'sin-lactosa', 'vegano', 'sin-gluten'] },
    { id: 'pina', name: 'Piña', store: 'Ara', group: 'fruta', portion: '1 taza (150 g)', kcal: 75, prot: 0.8, carb: 19, fat: 0.2, pack: 'Unidad (~10 tazas)', packPrice: 5000, portionsPerPack: 10, qtyStep: 0.5, min: 0.5, max: 3, tags: ['vegetariano', 'sin-lactosa', 'vegano', 'sin-gluten'] },
    // --- Otros ---
    { id: 'panela', name: 'Panela', store: 'D1', group: 'otro', portion: '1 trozo (20 g)', kcal: 75, prot: 0, carb: 19, fat: 0, pack: 'Panela 500 g (~25 trozos)', packPrice: 3800, portionsPerPack: 25, qtyStep: 0.5, min: 0.5, max: 3, tags: ['vegetariano', 'sin-lactosa', 'vegano', 'sin-gluten'] },
    { id: 'chocolate', name: 'Chocolate de mesa oscuro', store: 'D1', group: 'otro', portion: '1 pastilla (25 g)', kcal: 100, prot: 1, carb: 20, fat: 1.5, pack: 'Tableta 250 g (10 pastillas)', packPrice: 4500, portionsPerPack: 10, qtyStep: 0.5, min: 0.5, max: 2, tags: ['vegetariano', 'sin-lactosa', 'vegano'] },
  ],
  meals: [
    // --- Desayunos ---
    { id: 'des-arepa-huevos', name: 'Arepa con huevos pericos', slots: ['desayuno'], items: [{ food: 'arepa', qty: 1 }, { food: 'huevo', qty: 2 }, { food: 'tomate', qty: 0.5 }, { food: 'cebolla', qty: 0.5 }, { food: 'aceite', qty: 0.25 }], prep: 'Pica el tomate y la cebolla y sofríelos; añade el huevo batido y sirve con la arepa asada.' },
    { id: 'des-avena-banano', name: 'Avena con banano y maní', slots: ['desayuno'], items: [{ food: 'avena', qty: 1 }, { food: 'banano', qty: 1 }, { food: 'mani', qty: 0.5 }, { food: 'panela', qty: 0.5 }], prep: 'Cocina la avena en agua y endulza con panela; añade el banano en rodajas y el maní.' },
    { id: 'des-arepa-queso-chocolate', name: 'Arepa con queso y chocolate', slots: ['desayuno'], items: [{ food: 'arepa', qty: 1 }, { food: 'queso', qty: 2 }, { food: 'chocolate', qty: 0.5 }], prep: 'Asa la arepa, derrite el queso encima y acompáñala con chocolate caliente.' },
    { id: 'des-huevos-platano', name: 'Huevos revueltos con plátano y arepa', slots: ['desayuno'], items: [{ food: 'huevo', qty: 2 }, { food: 'platano', qty: 1 }, { food: 'arepa', qty: 1 }, { food: 'aceite', qty: 0.25 }], prep: 'Asa el plátano y la arepa; prepara los huevos revueltos con una cucharadita de aceite.' },
    { id: 'des-caldo-res', name: 'Caldo de res con papa y arepa', slots: ['desayuno'], items: [{ food: 'carne', qty: 0.5 }, { food: 'papa', qty: 1.5 }, { food: 'cebolla', qty: 0.5 }, { food: 'arepa', qty: 1 }], prep: 'Cocina la carne con la papa y la cebolla hasta que ablanden; sirve con la arepa.' },
    { id: 'des-arepa-atun', name: 'Arepa con atún y tomate', slots: ['desayuno'], items: [{ food: 'arepa', qty: 1 }, { food: 'atun', qty: 1 }, { food: 'tomate', qty: 1 }, { food: 'aceite', qty: 0.25 }], prep: 'Mezcla el atún escurrido con el tomate picado y un chorrito de aceite; sirve sobre la arepa.' },
    { id: 'des-tortilla-papa', name: 'Tortilla de papa con huevo', slots: ['desayuno'], items: [{ food: 'papa', qty: 1.5 }, { food: 'huevo', qty: 2 }, { food: 'cebolla', qty: 0.5 }, { food: 'aceite', qty: 0.25 }], prep: 'Cocina la papa y la cebolla, mézclalas con el huevo batido y cuaja la tortilla en la sartén.' },
    { id: 'des-yogurt-papaya', name: 'Yogurt con papaya y avena', slots: ['desayuno'], items: [{ food: 'yogurt', qty: 1 }, { food: 'papaya', qty: 1 }, { food: 'avena', qty: 0.5 }], prep: 'Sirve el yogurt con la papaya picada y la avena por encima.' },
    { id: 'des-sopa-verduras', name: 'Sopa de verduras con arepa y huevo', slots: ['desayuno'], items: [{ food: 'zanahoria', qty: 1 }, { food: 'repollo', qty: 1 }, { food: 'papa', qty: 1 }, { food: 'cebolla', qty: 0.5 }, { food: 'arepa', qty: 1 }, { food: 'huevo', qty: 1 }], prep: 'Hierve las verduras en agua con sal; sirve la sopa con la arepa y el huevo cocido.' },
    { id: 'des-tostadas-aguacate', name: 'Tostadas con aguacate y huevo', slots: ['desayuno'], items: [{ food: 'pan', qty: 1.5 }, { food: 'aguacate', qty: 1 }, { food: 'huevo', qty: 2 }, { food: 'tomate', qty: 0.5 }], prep: 'Tuesta el pan, unta el aguacate aplastado y corona con el huevo cocido y el tomate.' },
    { id: 'des-avena-mora-leche', name: 'Avena con mora y leche', slots: ['desayuno'], items: [{ food: 'avena', qty: 1 }, { food: 'leche', qty: 1 }, { food: 'mora', qty: 1 }], prep: 'Cocina la avena con la leche y añade la mora al final.' },
    { id: 'des-soya-arepa', name: 'Soya guisada con arepa y huevo', slots: ['desayuno'], items: [{ food: 'soya', qty: 1 }, { food: 'arepa', qty: 1 }, { food: 'huevo', qty: 1 }, { food: 'tomate', qty: 0.5 }, { food: 'cebolla', qty: 0.5 }, { food: 'aceite', qty: 0.25 }], prep: 'Hidrata la soya, guísala con tomate y cebolla y sirve con la arepa y el huevo.' },
    // --- Almuerzos ---
    { id: 'alm-arroz-pollo', name: 'Arroz con pollo, arvejas y ensalada', slots: ['almuerzo'], items: [{ food: 'arroz', qty: 1 }, { food: 'pollo', qty: 1 }, { food: 'arvejas', qty: 0.5 }, { food: 'zanahoria', qty: 0.5 }, { food: 'repollo', qty: 1 }, { food: 'aceite', qty: 0.25 }, { food: 'limon', qty: 1 }], prep: 'Cocina el arroz con el pollo desmechado y las arvejas; acompaña con ensalada de repollo y zanahoria.' },
    { id: 'alm-lentejas-arroz-platano', name: 'Lentejas con arroz y plátano', slots: ['almuerzo'], items: [{ food: 'lentejas', qty: 1 }, { food: 'arroz', qty: 1 }, { food: 'platano', qty: 1 }], prep: 'Guisa las lentejas con cebolla y ajo; sirve con arroz y plátano maduro asado.' },
    { id: 'alm-frijoles-arroz-huevo', name: 'Fríjoles con arroz, huevo y plátano', slots: ['almuerzo'], items: [{ food: 'frijoles', qty: 1 }, { food: 'arroz', qty: 1 }, { food: 'huevo', qty: 1 }, { food: 'platano', qty: 1 }], prep: 'Sirve los fríjoles con el arroz, el huevo cocido y el plátano asado.' },
    { id: 'alm-carne-papa', name: 'Carne de res con papa y arroz', slots: ['almuerzo'], items: [{ food: 'carne', qty: 1 }, { food: 'papa', qty: 1.5 }, { food: 'arroz', qty: 1 }, { food: 'tomate', qty: 0.5 }, { food: 'cebolla', qty: 0.5 }, { food: 'aceite', qty: 0.25 }], prep: 'Guisa la carne con tomate y cebolla; sirve con papa cocida y arroz.' },
    { id: 'alm-pasta-atun', name: 'Pasta con atún y tomate', slots: ['almuerzo'], items: [{ food: 'pasta', qty: 1 }, { food: 'atun', qty: 1 }, { food: 'tomate', qty: 1 }, { food: 'cebolla', qty: 0.5 }, { food: 'aceite', qty: 0.25 }], prep: 'Prepara un guiso de tomate y cebolla, mezcla con la pasta y el atún escurrido.' },
    { id: 'alm-sudado-pollo', name: 'Sudado de pollo con yuca y arroz', slots: ['almuerzo'], items: [{ food: 'pollo', qty: 1 }, { food: 'yuca', qty: 1 }, { food: 'arroz', qty: 1 }, { food: 'tomate', qty: 0.5 }, { food: 'cebolla', qty: 0.5 }, { food: 'aceite', qty: 0.25 }], prep: 'Cocina el pollo con tomate, cebolla y la yuca hasta que todo esté tierno; sirve con arroz.' },
    { id: 'alm-garbanzos-aguacate', name: 'Garbanzos con arroz y aguacate', slots: ['almuerzo'], items: [{ food: 'garbanzos', qty: 1 }, { food: 'arroz', qty: 1 }, { food: 'aguacate', qty: 0.5 }, { food: 'tomate', qty: 0.5 }], prep: 'Guisa los garbanzos con tomate y sirve con arroz y aguacate.' },
    { id: 'alm-soya-arroz-platano', name: 'Soya guisada con arroz y plátano', slots: ['almuerzo'], items: [{ food: 'soya', qty: 1 }, { food: 'arroz', qty: 1 }, { food: 'platano', qty: 1 }, { food: 'tomate', qty: 0.5 }, { food: 'cebolla', qty: 0.5 }, { food: 'aceite', qty: 0.25 }], prep: 'Hidrata la soya, guísala con tomate y cebolla y sirve con arroz y plátano.' },
    { id: 'alm-tilapia-arroz', name: 'Tilapia con arroz y ensalada', slots: ['almuerzo'], items: [{ food: 'tilapia', qty: 1 }, { food: 'arroz', qty: 1 }, { food: 'tomate', qty: 0.5 }, { food: 'pepino', qty: 0.5 }, { food: 'repollo', qty: 1 }, { food: 'limon', qty: 1 }, { food: 'aceite', qty: 0.25 }], prep: 'Asa la tilapia con limón; acompaña con arroz y ensalada de repollo, pepino y tomate.' },
    { id: 'alm-arroz-huevo-aguacate', name: 'Arroz con huevo, aguacate y ensalada', slots: ['almuerzo'], items: [{ food: 'arroz', qty: 1 }, { food: 'huevo', qty: 2 }, { food: 'aguacate', qty: 0.5 }, { food: 'tomate', qty: 0.5 }, { food: 'repollo', qty: 1 }], prep: 'Sirve el arroz con el huevo frito o cocido, el aguacate y la ensalada.' },
    { id: 'alm-higado-papa', name: 'Hígado encebollado con papa y arroz', slots: ['almuerzo'], items: [{ food: 'higado', qty: 1 }, { food: 'cebolla', qty: 1 }, { food: 'papa', qty: 1 }, { food: 'arroz', qty: 1 }, { food: 'aceite', qty: 0.25 }], prep: 'Saltea el hígado con la cebolla y sirve con papa cocida y arroz.' },
    { id: 'alm-arroz-garbanzos-espinaca', name: 'Arroz con garbanzos y espinaca', slots: ['almuerzo'], items: [{ food: 'arroz', qty: 1 }, { food: 'garbanzos', qty: 1 }, { food: 'espinaca', qty: 1 }, { food: 'cebolla', qty: 0.5 }, { food: 'aceite', qty: 0.25 }], prep: 'Saltea la espinaca con cebolla y mezcla con el arroz y los garbanzos.' },
    { id: 'alm-pasta-lentejas', name: 'Pasta con lentejas al tomate', slots: ['almuerzo'], items: [{ food: 'pasta', qty: 1 }, { food: 'lentejas', qty: 1 }, { food: 'tomate', qty: 1 }, { food: 'cebolla', qty: 0.5 }, { food: 'aceite', qty: 0.25 }], prep: 'Mezcla la pasta cocida con las lentejas y el guiso de tomate y cebolla.' },
    { id: 'alm-pasta-pollo', name: 'Pasta con pollo y habichuela', slots: ['almuerzo'], items: [{ food: 'pasta', qty: 1 }, { food: 'pollo', qty: 1 }, { food: 'habichuela', qty: 1 }, { food: 'tomate', qty: 0.5 }, { food: 'aceite', qty: 0.25 }], prep: 'Saltea el pollo con tomate y habichuela; mezcla con la pasta cocida.' },
    { id: 'alm-sopa-mazorca-pollo', name: 'Sopa de mazorca con pollo y papa', slots: ['almuerzo'], items: [{ food: 'mazorca', qty: 1 }, { food: 'pollo', qty: 1 }, { food: 'papa', qty: 1 }, { food: 'cebolla', qty: 0.5 }, { food: 'espinaca', qty: 1 }, { food: 'aceite', qty: 0.25 }], prep: 'Cocina el pollo con la mazorca y la papa; añade la espinaca al final.' },
    // --- Cenas ---
    { id: 'cen-arepa-queso-tomate', name: 'Arepa con queso y tomate', slots: ['cena'], items: [{ food: 'arepa', qty: 1 }, { food: 'queso', qty: 2 }, { food: 'tomate', qty: 1 }], prep: 'Asa la arepa, derrite el queso y acompaña con tomate en rodajas.' },
    { id: 'cen-huevos-arepa-aguacate', name: 'Huevos con arepa y aguacate', slots: ['cena'], items: [{ food: 'huevo', qty: 2 }, { food: 'arepa', qty: 1 }, { food: 'aguacate', qty: 0.5 }], prep: 'Prepara los huevos al gusto y sirve con arepa asada y aguacate.' },
    { id: 'cen-sopa-verduras-arepa', name: 'Sopa de verduras con arepa', slots: ['cena'], items: [{ food: 'papa', qty: 1 }, { food: 'zanahoria', qty: 1 }, { food: 'repollo', qty: 1 }, { food: 'espinaca', qty: 1 }, { food: 'cebolla', qty: 0.5 }, { food: 'arepa', qty: 1 }, { food: 'aceite', qty: 0.25 }], prep: 'Hierve las verduras en agua con sal y un chorrito de aceite; sirve con la arepa.' },
    { id: 'cen-atun-arroz-ensalada', name: 'Atún con arroz y ensalada', slots: ['cena'], items: [{ food: 'atun', qty: 1 }, { food: 'arroz', qty: 1 }, { food: 'tomate', qty: 0.5 }, { food: 'pepino', qty: 0.5 }, { food: 'repollo', qty: 1 }, { food: 'limon', qty: 1 }, { food: 'aceite', qty: 0.25 }], prep: 'Mezcla el atún con la ensalada y el limón; sirve con el arroz.' },
    { id: 'cen-tortilla-papa', name: 'Tortilla de papa con ensalada', slots: ['cena'], items: [{ food: 'papa', qty: 1.5 }, { food: 'huevo', qty: 2 }, { food: 'cebolla', qty: 0.5 }, { food: 'tomate', qty: 0.5 }, { food: 'aceite', qty: 0.25 }], prep: 'Cuaja la tortilla con papa y cebolla; acompáñala con ensalada de tomate.' },
    { id: 'cen-platano-queso-chocolate', name: 'Plátano con queso y chocolate', slots: ['cena'], items: [{ food: 'queso', qty: 2 }, { food: 'platano', qty: 1 }, { food: 'chocolate', qty: 0.5 }], prep: 'Asa el plátano, derrite el queso encima y acompáñalo con chocolate caliente.' },
    { id: 'cen-lentejas-arroz-aguacate', name: 'Lentejas con arroz y aguacate', slots: ['cena'], items: [{ food: 'lentejas', qty: 1 }, { food: 'arroz', qty: 1 }, { food: 'aguacate', qty: 0.5 }], prep: 'Sirve las lentejas guisadas con arroz y aguacate.' },
    { id: 'cen-pollo-papa', name: 'Pollo con papa y ensalada', slots: ['cena'], items: [{ food: 'pollo', qty: 1 }, { food: 'papa', qty: 1.5 }, { food: 'tomate', qty: 0.5 }, { food: 'repollo', qty: 1 }, { food: 'aceite', qty: 0.25 }], prep: 'Asa el pollo, sirve con papa cocida y ensalada de repollo y tomate.' },
    { id: 'cen-yogurt-avena-mora', name: 'Yogurt con avena y mora', slots: ['cena'], items: [{ food: 'yogurt', qty: 1 }, { food: 'avena', qty: 0.75 }, { food: 'mora', qty: 1 }], prep: 'Mezcla el yogurt con la avena y la mora; deja reposar unos minutos.' },
    { id: 'cen-arepa-frijoles-huevo', name: 'Arepa con fríjoles y huevo', slots: ['cena'], items: [{ food: 'arepa', qty: 1 }, { food: 'frijoles', qty: 0.75 }, { food: 'huevo', qty: 1 }, { food: 'tomate', qty: 0.5 }], prep: 'Calienta los fríjoles y sirve sobre la arepa con el huevo y el tomate.' },
    { id: 'cen-tilapia-yuca', name: 'Tilapia con yuca y ensalada', slots: ['cena'], items: [{ food: 'tilapia', qty: 1 }, { food: 'yuca', qty: 1 }, { food: 'repollo', qty: 1 }, { food: 'limon', qty: 1 }, { food: 'aceite', qty: 0.25 }], prep: 'Asa la tilapia con limón; sirve con yuca cocida y ensalada de repollo.' },
    { id: 'cen-soya-arroz-verduras', name: 'Soya salteada con arroz y verduras', slots: ['cena'], items: [{ food: 'soya', qty: 1 }, { food: 'arroz', qty: 1 }, { food: 'habichuela', qty: 1 }, { food: 'zanahoria', qty: 0.5 }, { food: 'aceite', qty: 0.25 }], prep: 'Saltea la soya hidratada con las verduras y mezcla con el arroz.' },
    { id: 'cen-arepa-queso-huevo', name: 'Arepa con queso y huevo', slots: ['cena'], items: [{ food: 'arepa', qty: 1 }, { food: 'queso', qty: 2 }, { food: 'huevo', qty: 1 }], prep: 'Asa la arepa, derrite el queso y sirve con el huevo cocido.' },
    { id: 'cen-pan-aguacate-atun', name: 'Pan con aguacate y atún', slots: ['cena'], items: [{ food: 'pan', qty: 1.5 }, { food: 'aguacate', qty: 1 }, { food: 'atun', qty: 1 }, { food: 'tomate', qty: 0.5 }], prep: 'Tuesta el pan, unta el aguacate y cubre con el atún y el tomate.' },
    // --- Medias mañanas ---
    { id: 'med-banano-mani', name: 'Banano con maní', slots: ['media'], items: [{ food: 'banano', qty: 1 }, { food: 'mani', qty: 0.5 }], prep: 'Come el banano con el maní tostado.' },
    { id: 'med-papaya-limon', name: 'Papaya picada con limón', slots: ['media'], items: [{ food: 'papaya', qty: 1 }, { food: 'limon', qty: 1 }], prep: 'Pica la papaya y báñala con jugo de limón.' },
    { id: 'med-yogurt-mora', name: 'Yogurt con mora', slots: ['media'], items: [{ food: 'yogurt', qty: 1 }, { food: 'mora', qty: 1 }], prep: 'Mezcla el yogurt con la mora.' },
    { id: 'med-naranja-mani', name: 'Naranja con maní', slots: ['media'], items: [{ food: 'naranja', qty: 1 }, { food: 'mani', qty: 0.5 }], prep: 'Pela la naranja y acompáñala con un puñado de maní.' },
    { id: 'med-panela-queso', name: 'Panela con queso', slots: ['media'], items: [{ food: 'panela', qty: 1 }, { food: 'queso', qty: 1 }], prep: 'Un trozo de panela con una tajada de queso campesino.' },
    { id: 'med-avena-banano', name: 'Avena con banano', slots: ['media'], items: [{ food: 'avena', qty: 0.75 }, { food: 'banano', qty: 1 }], prep: 'Cocina la avena en agua y añade el banano.' },
    { id: 'med-arepa-huevo', name: 'Arepa con huevo', slots: ['media'], items: [{ food: 'arepa', qty: 1 }, { food: 'huevo', qty: 1 }], prep: 'Arepa asada con un huevo cocido o revuelto.' },
    { id: 'med-pina-limon', name: 'Piña picada con limón', slots: ['media'], items: [{ food: 'pina', qty: 1 }, { food: 'limon', qty: 1 }], prep: 'Pica la piña y añade unas gotas de limón.' },
    // --- Meriendas ---
    { id: 'mer-yogurt-papaya', name: 'Yogurt con papaya', slots: ['merienda'], items: [{ food: 'yogurt', qty: 1 }, { food: 'papaya', qty: 1 }], prep: 'Mezcla el yogurt con la papaya picada.' },
    { id: 'mer-naranja-mani', name: 'Naranja con maní', slots: ['merienda'], items: [{ food: 'naranja', qty: 1 }, { food: 'mani', qty: 0.5 }], prep: 'Pela la naranja y acompáñala con maní.' },
    { id: 'mer-avena-leche-panela', name: 'Avena con leche y panela', slots: ['merienda'], items: [{ food: 'avena', qty: 0.75 }, { food: 'leche', qty: 1 }, { food: 'panela', qty: 0.5 }], prep: 'Cocina la avena con la leche y endulza con panela.' },
    { id: 'mer-papaya-mani', name: 'Papaya con maní', slots: ['merienda'], items: [{ food: 'papaya', qty: 1 }, { food: 'mani', qty: 0.5 }], prep: 'Papaya picada con maní tostado por encima.' },
    { id: 'mer-huevo-tomate', name: 'Huevo duro con tomate', slots: ['merienda'], items: [{ food: 'huevo', qty: 2 }, { food: 'tomate', qty: 1 }], prep: 'Huevos cocidos con tomate en rodajas.' },
    { id: 'mer-mora-panela', name: 'Mora con panela', slots: ['merienda'], items: [{ food: 'mora', qty: 1 }, { food: 'panela', qty: 0.5 }], prep: 'Mora fresca con un trocito de panela.' },
    { id: 'mer-arepa-queso', name: 'Arepa con queso', slots: ['merienda'], items: [{ food: 'arepa', qty: 1 }, { food: 'queso', qty: 1.5 }], prep: 'Arepa asada con queso derretido.' },
    { id: 'mer-platano-queso', name: 'Plátano con queso', slots: ['merienda'], items: [{ food: 'platano', qty: 1 }, { food: 'queso', qty: 1 }], prep: 'Plátano asado con una tajada de queso.' },
    { id: 'mer-banano-mani', name: 'Banano con maní', slots: ['merienda'], items: [{ food: 'banano', qty: 1 }, { food: 'mani', qty: 0.5 }], prep: 'Banano con maní tostado.' },
  ],
};

export const DIET_TOOL = {
  slug: 'generador-dieta-personalizada',
  calc: 'dieta',
  eyebrow: 'Herramienta gratuita',
  name: 'Generador de dieta personalizada',
  seoTitle: 'Dieta personalizada económica en Colombia (D1, Ara)',
  title: 'Generador de dieta personalizada económica para Colombia',
  description:
    'Genera gratis tu menú semanal personalizado para Colombia con alimentos económicos de D1 y Ara: porciones, costo en pesos y lista de compras.',
  excerpt: 'Crea un menú semanal ajustado a tu objetivo con alimentos económicos de D1 y Ara: porciones, costo en pesos y lista de compras.',
  updated: '2026-12-31',
  icon: 'apple',
  lang: 'es-CO',
  priceCurrency: 'COP',
  script: 'diet',
  cta: 'Generar mi menú →',
  data: DIET_DATA,
  form: `
<form class="calc" data-calc="dieta" novalidate>
  <h2>Genera tu menú semanal</h2>
  <p class="panel-text">Completa tus datos y elige cómo quieres comer. El menú y los cálculos se hacen en tu navegador.</p>
  <div class="calc-grid cols-2">
    <div class="field">
      <label for="dieta-sexo">Sexo biológico</label>
      <select id="dieta-sexo" name="sexo">
        <option value="mujer">Mujer</option>
        <option value="hombre">Hombre</option>
      </select>
    </div>
    <div class="field">
      <label for="dieta-edad">Edad</label>
      <div class="input-unit"><input id="dieta-edad" name="edad" type="number" inputmode="numeric" min="18" max="80" placeholder="Ej.: 30" required><span>años</span></div>
    </div>
    <div class="field">
      <label for="dieta-peso">Peso corporal</label>
      <div class="input-unit"><input id="dieta-peso" name="peso" type="number" inputmode="decimal" step="0.1" min="40" max="250" placeholder="Ej.: 70" required><span>kg</span></div>
    </div>
    <div class="field">
      <label for="dieta-altura">Altura</label>
      <div class="input-unit"><input id="dieta-altura" name="altura" type="number" inputmode="decimal" step="0.5" min="130" max="220" placeholder="Ej.: 170" required><span>cm</span></div>
    </div>
    <div class="field">
      <label for="dieta-actividad">Nivel de actividad</label>
      <select id="dieta-actividad" name="actividad">
        <option value="1.2">Sedentario: trabajo sentado y poco movimiento</option>
        <option value="1.375" selected>Ligero: ejercicio 1–3 días por semana</option>
        <option value="1.55">Moderado: entrenamiento 3–5 días por semana</option>
        <option value="1.725">Intenso: entrenamiento 6–7 días por semana</option>
        <option value="1.9">Muy intenso: trabajo físico duro o doble sesión</option>
      </select>
    </div>
    <div class="field">
      <label for="dieta-objetivo">Objetivo</label>
      <select id="dieta-objetivo" name="objetivo">
        <option value="perder">Perder grasa</option>
        <option value="mantener" selected>Mantener peso</option>
        <option value="ganar">Ganar músculo</option>
      </select>
    </div>
    <div class="field">
      <label for="dieta-comidas">Comidas al día</label>
      <select id="dieta-comidas" name="comidas">
        <option value="3">3 comidas (desayuno, almuerzo y cena)</option>
        <option value="4" selected>4 comidas (con merienda)</option>
        <option value="5">5 comidas (media mañana y merienda)</option>
      </select>
    </div>
    <div class="field">
      <label for="dieta-alimentacion">Tipo de alimentación</label>
      <select id="dieta-alimentacion" name="alimentacion">
        <option value="todo" selected>Como de todo</option>
        <option value="vegetariano">Vegetariano (incluye huevo y lácteos)</option>
        <option value="sin-lactosa">Sin lactosa</option>
      </select>
    </div>
  </div>
  <div class="calc-actions">
    <button class="btn btn-primary" type="submit">Generar mi menú semanal</button>
    <button class="btn btn-ghost" type="reset">Limpiar</button>
  </div>
  <div class="calc-error" role="alert"></div>
</form>
<div class="calc-result diet-result" id="dieta-resultado" aria-live="polite"></div>`,
  content: `
<h2>Qué hace este generador de dieta</h2>
<p>Esta herramienta gratuita crea un menú de siete días, de lunes a domingo, adaptado a tu edad, peso, altura, nivel de actividad y objetivo. No es una dieta milagro ni una promesa de resultados: es una forma práctica de organizar comidas económicas con alimentos que puedes encontrar en <strong>D1</strong> y <strong>Ara</strong>, dos de las tiendas de descuento más presentes en Colombia.</p>
<p>Con tus datos calculamos una estimación de tu gasto energético diario y la repartimos entre las comidas que elijas. Después seleccionamos platos colombianos sencillos, ajustamos las porciones y estimamos cuánto costaría la semana en pesos colombianos. Todo ocurre en tu navegador: no necesitas registrarte ni enviarnos información.</p>
<p>Si quieres entender mejor las cifras, consulta nuestras guías sobre el <a href="/articulos/deficit-calorico-como-calcularlo.html">déficit calórico</a> y sobre <a href="/articulos/cuanta-proteina-necesitas-al-dia.html">cuánta proteína necesitas al día</a>, o usa la <a href="/herramientas/calculadora-calorias.html">calculadora de calorías</a> y la <a href="/herramientas/calculadora-proteina.html">calculadora de proteína</a> por separado.</p>

<h2>Cómo funciona</h2>
<ul>
  <li><strong>Energía:</strong> estimamos tu metabolismo basal con la fórmula de Mifflin-St Jeor, la multiplicamos por tu nivel de actividad y aplicamos tu objetivo: un 20 % menos para perder grasa, el mantenimiento o un 12 % más para ganar músculo. Aplicamos un mínimo de 1.200 kcal en mujeres y 1.500 kcal en hombres.</li>
  <li><strong>Macronutrientes:</strong> la proteína se calcula según tu peso y tu objetivo (1,8 g/kg para perder grasa, 1,6 g/kg para mantener y 2,0 g/kg para ganar músculo). Las grasas aportan alrededor del 27 % de las calorías y los carbohidratos, el resto.</li>
  <li><strong>Platos:</strong> elegimos entre desayunos, almuerzos, cenas y meriendas típicas, evitando repetir el mismo plato demasiados días seguidos. Puedes pulsar «Otro menú» para obtener una combinación distinta.</li>
  <li><strong>Porciones:</strong> ajustamos las cantidades de cada alimento para acercarnos a tu objetivo de calorías y proteína. Si tu objetivo es muy alto o muy bajo, el menú muestra el total real y te avisa si no fue posible alcanzarlo.</li>
</ul>

<h2>Alimentos y tiendas D1 y Ara</h2>
<p>Los platos se construyen con alimentos básicos de precio estable: arroz, arepa, plátano, yuca, papa, pasta, avena, huevos, pollo, carne, atún, legumbres, verduras de temporada y frutas económicas como banano, papaya, naranja, mora y piña. Los lácteos se limitan a leche, yogurt natural y queso campesino.</p>
<p>Los precios son <strong>referencias típicas</strong> en pesos colombianos y varían según la ciudad, la tienda y la fecha. Úsalos como orientación para presupuestar, no como una cotización. Estos son algunos ejemplos:</p>
<div class="table-wrap">
  <table>
    <thead><tr><th>Alimento</th><th>Paquete de referencia</th><th>Precio aprox. (COP)</th></tr></thead>
    <tbody>
      <tr><td>Arroz blanco</td><td>Bolsa 1 kg</td><td>$ 4.200</td></tr>
      <tr><td>Huevos rojos AA</td><td>Bandeja x 12</td><td>$ 8.900</td></tr>
      <tr><td>Pechuga de pollo</td><td>Bandeja 500 g</td><td>$ 13.900</td></tr>
      <tr><td>Lentejas</td><td>Bolsa 500 g</td><td>$ 4.900</td></tr>
      <tr><td>Arepas blancas</td><td>Paquete x 5</td><td>$ 4.500</td></tr>
      <tr><td>Banano</td><td>Kilo</td><td>$ 3.200</td></tr>
      <tr><td>Leche entera</td><td>Bolsa 1 L</td><td>$ 4.200</td></tr>
      <tr><td>Aceite vegetal</td><td>Botella 1 L</td><td>$ 9.800</td></tr>
    </tbody>
  </table>
</div>

<h2>Cómo usar la lista de compras</h2>
<p>El menú se acompaña de una lista de compras semanal agrupada por tienda (D1, Ara o cualquiera de las dos). Las cantidades se redondean hacia arriba a paquetes completos, porque en la tienda no se compran fracciones de bolsa. Por eso el total de la compra suele ser algo mayor que el costo de lo que consumirás en la semana: lo que sobra queda en tu despensa para la siguiente.</p>
<p>Antes de salir a comprar, revisa lo que ya tienes en casa y descuenta esos alimentos. Si un producto está más barato en otra tienda o en la plaza de mercado, sustitúyelo sin problema: la lista es una guía, no una obligación.</p>

<h2>Consejos para ajustar el presupuesto</h2>
<ul>
  <li><strong>Prioriza proteínas económicas:</strong> huevos, lentejas, fríjoles, garbanzos y soya texturizada cuestan menos por gramo de proteína que la carne de res. Alterna pollo, carne y pescado con legumbres a lo largo de la semana.</li>
  <li><strong>Compra frutas y verduras de temporada:</strong> suelen estar más frescas y baratas. El repollo, la zanahoria, la cebolla y el tomate rinden mucho.</li>
  <li><strong>Cocina por lotes:</strong> prepara fríjoles o lentejas para dos o tres días y refrigéralos en porciones. Ahorras tiempo, gas y dinero.</li>
  <li><strong>No elimines grupos de alimentos:</strong> una dieta sostenible incluye carbohidratos, grasas saludables, proteínas y verduras. Si quieres perder grasa, el déficit moderado y la constancia funcionan mejor que las restricciones extremas.</li>
  <li><strong>Hidrátate:</strong> el agua, el café y las infusiones sin azúcar son las opciones más económicas. Lee nuestra guía sobre <a href="/articulos/hidratacion-cuando-entrenas.html">hidratación cuando entrenas</a>.</li>
</ul>

<h2>Límites y seguridad</h2>
<p>Esta herramienta es una orientación educativa para adultos sanos de 18 a 80 años. No sustituye la valoración de un médico o de un nutricionista dietista, y no está diseñada para embarazo, lactancia, menores de edad ni para personas con diabetes, enfermedad renal, trastornos de la conducta alimentaria u otras condiciones que requieran un plan individual. Si estás en alguno de esos casos, busca acompañamiento profesional antes de cambiar tu alimentación. Tampoco prometemos perder ni ganar una cantidad concreta de peso: los resultados dependen de muchos factores y del tiempo.</p>`,
  faq: [
    { q: '¿El generador de dieta es gratis?', a: 'Sí. Puedes generar todos los menús que quieras sin registrarte ni pagar nada. El cálculo se hace en tu navegador y no almacenamos tus datos.' },
    { q: '¿Sirve si tengo diabetes, estoy embarazada o doy lactancia?', a: 'No está pensado para esos casos. El embarazo, la lactancia y las enfermedades que requieren control dietético necesitan un plan individual hecho por un profesional. Consulta con tu médico o nutricionista dietista antes de usar el menú.' },
    { q: '¿Cómo se calculan los precios?', a: 'Son precios de referencia típicos de D1 y Ara en Colombia, en pesos colombianos, y pueden variar según la ciudad y la fecha. La lista de compras redondea a paquetes completos y el costo es una estimación orientativa.' },
    { q: '¿Puedo usar el menú fuera de Colombia?', a: 'Los platos y los precios están pensados para Colombia. Si vives en otro país, puedes usar la estructura y las porciones como referencia, pero tendrás que adaptar los alimentos y los precios a tu tienda local.' },
    { q: '¿Los menús se repiten?', a: 'Cada vez que pulsas «Otro menú» se genera una combinación distinta con los mismos datos. Aun así, los alimentos y platos son limitados, así que algunas comidas pueden coincidir entre semanas. Puedes cambiar los alimentos por otros de precio similar o repetir los platos que más te gusten.' },
  ],
};
