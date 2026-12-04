const LANGUAGES = {
    python: { label: 'Python', short: 'PY' },
    rust: { label: 'Rust', short: 'RS' },
    c: { label: 'C', short: 'C' },
    java: { label: 'Java', short: 'JV' }
};

const GROUPS = [
    { title: 'Menú', items: ['inicio'] },
    
    { title: 'Estructuras de datos', items: ['estructuras', 'tuplas', 'conjuntos', 'pilas', 'colas', 'listas', 'hash', 'arboles', 'grafos'] },
    { title: 'Métodos de ordenamiento', items: ['ordenamiento', 'burbuja', 'seleccion', 'quicksort'] }
];

const TOPICS = {
    inicio: {
        title: 'Inicio',
        icon: 'bi-house-door',
        group: 'Menú',
        lead: 'Bienvenido al tutorial interactivo de estructuras de datos de la Universidad Politécnica de Bacalar.',
        body: [
            'Una estructura de datos es una forma de organizar, almacenar y manipular información para que las operaciones se realicen de manera eficiente. Elegir la estructura adecuada puede reducir drásticamente el tiempo de ejecución y el consumo de memoria de un programa.',
            'En este tutorial encontrarás una descripción de cada tema, sus operaciones principales, su complejidad y un ejemplo equivalente en Python, Rust, C y Java. Usa el menú lateral para navegar y el selector de lenguaje de la barra superior para cambiar los ejemplos.'
        ],
        facts: [
            ['Aprende', 'Conceptos, operaciones y casos de uso de cada estructura.'],
            ['Compara', 'Complejidad temporal de las operaciones más comunes.'],
            ['Practica', 'Ejemplos de código en cuatro lenguajes diferentes.']
        ],
        advice: 'Comienza con «Estructuras de datos» para obtener una visión general y después avanza tema por tema en el orden del menú.',
        code: {
            python: `temas = ["Tuplas", "Conjuntos", "Pilas", "Colas", "Listas enlazadas", "Tablas Hash", "Árboles", "Gráfos"]
for indice, tema in enumerate(temas, start=1):
    print(indice, tema)`,
            rust: `let temas = ["Tuplas", "Conjuntos", "Pilas", "Colas", "Listas enlazadas", "Tablas Hash", "Árboles", "Gráfos"];
for (indice, tema) in temas.iter().enumerate() {
    println!("{} {}", indice + 1, tema);
}`,
            c: `#include <stdio.h>
int main(void) {
    const char *temas[] = {"Tuplas", "Conjuntos", "Pilas", "Colas", "Listas enlazadas", "Tablas Hash", "Arboles", "Grafos"};
    for (int i = 0; i < 8; i++) {
        printf("%d %s\\n", i + 1, temas[i]);
    }
    return 0;
}`,
            java: `String[] temas = {"Tuplas", "Conjuntos", "Pilas", "Colas", "Listas enlazadas", "Tablas Hash", "Árboles", "Gráfos"};
for (int i = 0; i < temas.length; i++) {
    System.out.println((i + 1) + " " + temas[i]);
}`
        }
    },
    estructuras: {
        title: 'Estructuras de datos',
        icon: 'bi-diagram-3',
        group: 'Estructuras de datos',
        lead: 'Forma de organizar los datos para facilitar su acceso, modificación y procesamiento.',
        body: [
            'Toda estructura de datos define tres elementos: la manera de representar la información, las operaciones permitidas y el costo computacional de esas operaciones. No es lo mismo una estructura abstracta —como una pila— que su implementación concreta, por ejemplo un arreglo o una lista enlazada.',
            'Las estructuras se clasifican en lineales, cuando los elementos forman una secuencia; jerárquicas, cuando existe una relación padre-hijo; y no lineales o de grafo, cuando cualquier elemento puede conectarse con varios más. También se distinguen las estructuras estáticas, de tamaño fijo, y las dinámicas, que crecen durante la ejecución.'
        ],
        facts: [
            ['Lineales', 'Arreglos, tuplas, pilas, colas y listas enlazadas.'],
            ['Jerárquicas', 'Árboles binarios, montículos y árboles de búsqueda.'],
            ['No lineales', 'Grafos dirigidos, no dirigidos y ponderados.'],
            ['Criterio de elección', 'Frecuencia de lectura, inserción, búsqueda y memoria disponible.']
        ],
        complexity: [
            ['Arreglo', 'O(1)', 'O(n)', 'O(n)'],
            ['Lista enlazada', 'O(n)', 'O(1)', 'O(n)'],
            ['Tabla hash', 'O(1)', 'O(1)', 'O(n)'],
            ['Árbol balanceado', 'O(log n)', 'O(log n)', 'O(log n)']
        ],
        complexityHead: ['Estructura', 'Acceso', 'Inserción', 'Búsqueda'],
        advice: 'No existe una estructura perfecta: selecciona la que mejor se ajuste a las operaciones que tu problema realiza con más frecuencia.',
        code: {
            python: `class Estudiante:
    def __init__(self, nombre, matricula):
        self.nombre = nombre
        self.matricula = matricula

grupo = [Estudiante("Ana", 101), Estudiante("Luis", 102)]
print([e.nombre for e in grupo])`,
            rust: `#[derive(Debug)]
struct Estudiante {
    nombre: String,
    matricula: u32,
}

let grupo = vec![
    Estudiante { nombre: String::from("Ana"), matricula: 101 },
    Estudiante { nombre: String::from("Luis"), matricula: 102 },
];
println!("{:?}", grupo[0].nombre);`,
            c: `#include <stdio.h>
typedef struct {
    char nombre[40];
    int matricula;
} Estudiante;

int main(void) {
    Estudiante grupo[2] = {{"Ana", 101}, {"Luis", 102}};
    printf("%s\\n", grupo[0].nombre);
    return 0;
}`,
            java: `record Estudiante(String nombre, int matricula) {}

Estudiante[] grupo = {
    new Estudiante("Ana", 101),
    new Estudiante("Luis", 102)
};
System.out.println(grupo[0].nombre());`
        }
    },
    tuplas: {
        title: 'Tuplas',
        icon: 'bi-intersect',
        group: 'Estructuras de datos',
        lead: 'Secuencia ordenada e inmutable de valores que pueden tener tipos distintos.',
        body: [
            'Una tupla agrupa varios valores en un solo objeto. A diferencia de una lista, no se puede modificar después de crearla: no se pueden añadir, quitar ni cambiar elementos. Esta característica la hace útil para representar registros fijos, coordenadas, pares clave-valor o resultados múltiples de una función.',
            'El acceso es posicional y constante: para llegar al elemento en la índice i se calcula directamente su dirección. En lenguajes como Python y Rust las tuplas son nativas; en C se simulan con estructuras y en Java con records o clases inmutables.'
        ],
        facts: [
            ['Ordenadas', 'Cada elemento tiene una posición fija.'],
            ['Inmutables', 'Su contenido no cambia tras la creación.'],
            ['Heterogéneas', 'Pueden combinar enteros, texto, booleanos u otros tipos.'],
            ['Uso típico', 'Coordenadas, registros y retorno de varios valores.']
        ],
        complexity: [
            ['Acceso por índice', 'O(1)', 'La posición se calcula directamente.'],
            ['Recorrido', 'O(n)', 'Se visita cada elemento una vez.'],
            ['Modificación', 'No disponible', 'Se crea una tupla nueva.']
        ],
        advice: 'Usa una tupla cuando la cantidad de datos sea fija y quieras protegerla de cambios accidentales; elige una lista si necesitarás agregar o eliminar elementos.',
        code: {
            python: `punto = (18.701878, -88.399868)
latitud, longitud = punto
print(latitud, longitud)

persona = ("Ana", 20, True)
print(persona[0])`,
            rust: `let punto: (f64, f64) = (18.701878, -88.399868);
let (latitud, longitud) = punto;
println!("{}, {}", latitud, longitud);

let persona: (&str, u8, bool) = ("Ana", 20, true);
println!("{}", persona.0);`,
            c: `#include <stdio.h>
typedef struct {
    double latitud;
    double longitud;
} Punto;

int main(void) {
    Punto punto = {18.701878, -88.399868};
    printf("%.6f %.6f\\n", punto.latitud, punto.longitud);
    return 0;
}`,
            java: `record Punto(double latitud, double longitud) {}

Punto punto = new Punto(18.701878, -88.399868);
System.out.println(punto.latitud() + " " + punto.longitud());

record Persona(String nombre, int edad, boolean activo) {}`
        }
    },
    conjuntos: {
        title: 'Conjuntos',
        icon: 'bi-bounding-box-circles',
        group: 'Estructuras de datos',
        lead: 'Colección de elementos únicos sin un orden definido.',
        body: [
            'Un conjunto representa una colección de valores distintos. No admite repetidos y el orden de los elementos no forma parte de su significado, por lo que {1, 2} y {2, 1} son el mismo conjunto. Sus operaciones fundamentales son unión, intersección, diferencia y comprobación de pertenencia.',
            'La implementación habitual usa una tabla hash, lo que permite saber si un elemento pertenece al conjunto en tiempo promedio constante. También pueden representarse con arreglos ordenados cuando se requiere recorrer los valores en orden o con mapas de bits cuando el universo de valores es pequeño.'
        ],
        facts: [
            ['Unicidad', 'Cada valor aparece una sola vez.'],
            ['Unión', 'Elementos que están en A, en B o en ambos.'],
            ['Intersección', 'Elementos presentes en A y en B.'],
            ['Diferencia', 'Elementos de A que no están en B.']
        ],
        complexity: [
            ['Pertenencia', 'O(1)', 'Promedio con tabla hash.'],
            ['Inserción', 'O(1)', 'Promedio; peor caso O(n).'],
            ['Unión', 'O(n + m)', 'Según el tamaño de ambos conjuntos.']
        ],
        advice: 'Emplea conjuntos para eliminar duplicados, validar pertenencia rápida o calcular relaciones entre grupos de datos.',
        code: {
            python: `a = {1, 2, 3, 4}
b = {3, 4, 5, 6}

print(a | b)
print(a & b)
print(a - b)
print(2 in a)`,
            rust: `use std::collections::HashSet;

let a: HashSet<i32> = [1, 2, 3, 4].into_iter().collect();
let b: HashSet<i32> = [3, 4, 5, 6].into_iter().collect();

let union: HashSet<_> = a.union(&b).copied().collect();
let interseccion: HashSet<_> = a.intersection(&b).copied().collect();
println!("{:?} {:?}", union, interseccion);`,
            c: `#include <stdio.h>
int main(void) {
    unsigned int a = 1u << 1 | 1u << 2 | 1u << 3;
    unsigned int b = 1u << 2 | 1u << 4;
    unsigned int interseccion = a & b;
    unsigned int unionc = a | b;
    printf("%u %u\\n", interseccion, unionc);
    return 0;
}`,
            java: `Set<Integer> a = new HashSet<>(List.of(1, 2, 3, 4));
Set<Integer> b = new HashSet<>(List.of(3, 4, 5, 6));

Set<Integer> union = new HashSet<>(a);
union.addAll(b);
a.retainAll(b);
System.out.println(union);
System.out.println(a);`
        }
    },
    pilas: {
        title: 'Pilas',
        icon: 'bi-layers',
        group: 'Estructuras de datos',
        lead: 'Estructura LIFO: el último elemento insertado es el primero en salir.',
        body: [
            'La pila funciona como una pila de platos: solo se puede acceder al elemento superior. Sus operaciones básicas son push, para insertar; pop, para extraer; y peek o top, para consultar sin extraer. El principio LIFO —Last In, First Out— la distingue de la cola.',
            'Aparece en el deshacer de editores, la evaluación de expresiones, el recorrido en profundidad de grafos, la gestión de llamadas a funciones mediante la pila de ejecución y el orden de despliegue de una aplicación.'
        ],
        facts: [
            ['Push', 'Añade un elemento a la cima.'],
            ['Pop', 'Extrae el elemento de la cima.'],
            ['Peek', 'Lee la cima sin extraerla.'],
            ['LIFO', 'Último en entrar, primero en salir.']
        ],
        complexity: [
            ['Push', 'O(1)', 'Inserción al final.'],
            ['Pop', 'O(1)', 'Extracción al final.'],
            ['Búsqueda', 'O(n)', 'Puede requerir recorrer toda la pila.']
        ],
        advice: 'Elige una pila cuando el procesamiento deba realizarse en orden inverso al de llegada o cuando necesites retroceder pasos.',
        code: {
            python: `pila = []
pila.append(10)
pila.append(20)
pila.append(30)

print(pila[-1])
print(pila.pop())
print(pila.pop())`,
            rust: `let mut pila: Vec<i32> = Vec::new();
pila.push(10);
pila.push(20);
pila.push(30);

println!("{:?}", pila.last());
println!("{:?}", pila.pop());
println!("{:?}", pila.pop());`,
            c: `#include <stdio.h>
#define MAX 10
int pila[MAX];
int tope = -1;

void push(int valor) { pila[++tope] = valor; }
int pop(void) { return pila[tope--]; }

int main(void) {
    push(10); push(20); push(30);
    printf("%d %d\\n", pop(), pop());
    return 0;
}`,
            java: `Deque<Integer> pila = new ArrayDeque<>();
pila.push(10);
pila.push(20);
pila.push(30);

System.out.println(pila.peek());
System.out.println(pila.pop());
System.out.println(pila.pop());`
        }
    },
    colas: {
        title: 'Colas',
        icon: 'bi-arrow-right-square',
        group: 'Estructuras de datos',
        lead: 'Estructura FIFO: el primer elemento insertado es el primero en salir.',
        body: [
            'La cola modela una fila de espera. Inserta por el final —enqueue— y extrae por el frente —dequeue—. Las variantes más habituales son la cola circular, que aprovecha los espacios liberados de un arreglo; la cola doble, que permite insertar y extraer por ambos extremos; y la cola con prioridad, donde el orden depende de una clave.',
            'Se utiliza en buffers de impresión, procesamiento de solicitudes, recursividad mediante colas de tareas, recorridos en anchura de árboles y grafos y simulación de eventos.'
        ],
        facts: [
            ['Enqueue', 'Inserta un elemento al final.'],
            ['Dequeue', 'Extrae el elemento del frente.'],
            ['FIFO', 'Primero en entrar, primero en salir.'],
            ['Cola circular', 'Reutiliza las posiciones libres del arreglo.']
        ],
        complexity: [
            ['Enqueue', 'O(1)', 'Con puntero al final.'],
            ['Dequeue', 'O(1)', 'Con puntero al frente.'],
            ['Recorrido', 'O(n)', 'Se visitan todos los elementos.']
        ],
        advice: 'Usa una cola cuando debas procesar tareas en el mismo orden en que llegan o cuando necesites un recorrido por niveles.',
        code: {
            python: `from collections import deque

cola = deque()
cola.append("A")
cola.append("B")
cola.append("C")

print(cola.popleft())
print(cola[0])`,
            rust: `use std::collections::VecDeque;

let mut cola = VecDeque::new();
cola.push_back("A");
cola.push_back("B");
cola.push_back("C");

println!("{:?}", cola.pop_front());
println!("{:?}", cola.front());`,
            c: `#include <stdio.h>
#define MAX 5
int cola[MAX], frente = 0, final = 0, cantidad = 0;

void encolar(int valor) {
    cola[final] = valor;
    final = (final + 1) % MAX;
    cantidad++;
}
int desencolar(void) {
    int valor = cola[frente];
    frente = (frente + 1) % MAX;
    cantidad--;
    return valor;
}
int main(void) {
    encolar(1); encolar(2); encolar(3);
    printf("%d %d\\n", desencolar(), desencolar());
    return 0;
}`,
            java: `Queue<String> cola = new ArrayDeque<>();
cola.offer("A");
cola.offer("B");
cola.offer("C");

System.out.println(cola.poll());
System.out.println(cola.peek());`
        }
    },
    listas: {
        title: 'Listas enlazadas',
        icon: 'bi-list-check',
        group: 'Estructuras de datos',
        lead: 'Secuencia de nodos conectados por referencias en lugar de posiciones contiguas.',
        body: [
            'Cada nodo de una lista enlazada guarda un valor y una referencia al siguiente nodo. En la lista doblemente enlazada también guarda la referencia al anterior. A diferencia del arreglo, los nodos no ocupan memoria contigua y pueden crecer o reducirse dinámicamente.',
            'La inserción y eliminación son constantes si ya se tiene la referencia del nodo, pero el acceso por índice es lineal porque hay que recorrer la cadena. Es la base de muchas implementaciones de pilas, colas y tablas hash con encadenamiento.'
        ],
        facts: [
            ['Nodo', 'Valor más referencia al siguiente.'],
            ['Simple', 'Solo avanza en un sentido.'],
            ['Doble', 'Referencias al siguiente y al anterior.'],
            ['Circular', 'El último nodo apunta al primero.']
        ],
        complexity: [
            ['Inserción al inicio', 'O(1)', 'Solo cambia la cabeza.'],
            ['Acceso por índice', 'O(n)', 'Hay que seguir las referencias.'],
            ['Eliminación con referencia', 'O(1)', 'Ajusta los punteros.']
        ],
        advice: 'Prefiere una lista enlazada cuando haya muchas inserciones y eliminaciones, y un arreglo cuando predomine el acceso aleatorio por índice.',
        code: {
            python: `class Nodo:
    def __init__(self, valor):
        self.valor = valor
        self.siguiente = None

cabeza = Nodo(10)
cabeza.siguiente = Nodo(20)
cabeza.siguiente.siguiente = Nodo(30)

actual = cabeza
while actual:
    print(actual.valor)
    actual = actual.siguiente`,
            rust: `struct Nodo {
    valor: i32,
    siguiente: Option<Box<Nodo>>,
}

let mut cabeza: Option<Box<Nodo>> = None;
for valor in [10, 20, 30] {
    cabeza = Some(Box::new(Nodo { valor, siguiente: cabeza }));
}
println!("{:?}", cabeza.as_ref().unwrap().valor);`,
            c: `#include <stdio.h>
#include <stdlib.h>
typedef struct Nodo {
    int valor;
    struct Nodo *siguiente;
} Nodo;

int main(void) {
    Nodo *cabeza = malloc(sizeof(Nodo));
    cabeza->valor = 10;
    cabeza->siguiente = malloc(sizeof(Nodo));
    cabeza->siguiente->valor = 20;
    cabeza->siguiente->siguiente = NULL;
    printf("%d %d\\n", cabeza->valor, cabeza->siguiente->valor);
    return 0;
}`,
            java: `class Main {
    static class Nodo {
        int valor;
        Nodo siguiente;
        Nodo(int valor) { this.valor = valor; }
    }

    public static void main(String[] args) {
        Nodo cabeza = new Nodo(10);
        cabeza.siguiente = new Nodo(20);
        cabeza.siguiente.siguiente = new Nodo(30);
        System.out.println(cabeza.valor);
    }
}`
        }
    },
    hash: {
        title: 'Tablas Hash',
        icon: 'bi-hash',
        group: 'Estructuras de datos',
        lead: 'Asocia claves con valores mediante una función hash que calcula la posición de almacenamiento.',
        body: [
            'Una tabla hash convierte cada clave en un índice usando una función hash y almacena el valor en esa posición. Si dos claves producen el mismo índice ocurre una colisión, que se resuelve mediante encadenamiento —lista de nodos en la misma posición— o sondeo lineal, cuadrático y doble hash.',
            'El factor de carga, relación entre elementos y capacidad, determina cuándo debe redimensionarse la tabla para conservar la eficiencia. Con una buena función hash y un factor de carga controlado, inserción, búsqueda y eliminación son O(1) en promedio.'
        ],
        facts: [
            ['Clave', 'Valor usado para calcular el índice.'],
            ['Función hash', 'Transforma la clave en una posición.'],
            ['Colisión', 'Dos claves con el mismo índice.'],
            ['Factor de carga', 'Elementos dividido entre capacidad.']
        ],
        complexity: [
            ['Inserción', 'O(1)', 'Promedio.'],
            ['Búsqueda', 'O(1)', 'Promedio; O(n) si todas colisionan.'],
            ['Eliminación', 'O(1)', 'Promedio.']
        ],
        advice: 'Utiliza tablas hash para diccionarios, índices, conteo de frecuencias y cualquier búsqueda rápida por clave donde el orden no sea importante.',
        code: {
            python: `tabla = {"Ana": 101, "Luis": 102, "Sofía": 103}
tabla["José"] = 104

print(tabla["Luis"])
print("Ana" in tabla)
print(tabla.get("Carlos", "No encontrado"))`,
            rust: `use std::collections::HashMap;

let mut tabla = HashMap::new();
tabla.insert("Ana", 101);
tabla.insert("Luis", 102);
tabla.insert("Sofía", 103);

println!("{:?}", tabla.get("Luis"));
println!("{:?}", tabla.contains_key("Ana"));`,
            c: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#define TAM 7
typedef struct Entrada {
    char clave[20];
    int valor;
    struct Entrada *siguiente;
} Entrada;
Entrada *tabla[TAM] = {0};

unsigned hash(const char *clave) {
    unsigned h = 0;
    for (int i = 0; clave[i]; i++) h = h * 31 + clave[i];
    return h % TAM;
}
int main(void) {
    Entrada *e = malloc(sizeof(Entrada));
    strcpy(e->clave, "Ana");
    e->valor = 101;
    unsigned i = hash(e->clave);
    e->siguiente = tabla[i];
    tabla[i] = e;
    return 0;
}`,
            java: `Map<String, Integer> tabla = new HashMap<>();
tabla.put("Ana", 101);
tabla.put("Luis", 102);
tabla.put("Sofía", 103);

System.out.println(tabla.get("Luis"));
System.out.println(tabla.containsKey("Ana"));
System.out.println(tabla.getOrDefault("Carlos", -1));`
        }
    },
    arboles: {
        title: 'Árboles',
        icon: 'bi-diagram-2',
        group: 'Estructuras de datos',
        lead: 'Estructura jerárquica de nodos con una raíz, padres, hijos y hojas.',
        body: [
            'Un árbol es una colección de nodos donde cada nodo, salvo la raíz, tiene un padre. Los nodos sin hijos se llaman hojas y la altura es el número de niveles desde la raíz hasta la hoja más profunda. En un árbol binario cada nodo tiene como máximo dos hijos.',
            'El árbol binario de búsqueda coloca los valores menores a la izquierda y los mayores a la derecha, permitiendo búsquedas eficientes si está balanceado. Los árboles AVL y rojo-negro garantizan el equilibrio; los montículos se usan en colas de prioridad y los árboles B en índices de bases de datos.'
        ],
        facts: [
            ['Raíz', 'Nodo superior del árbol.'],
            ['Hojas', 'Nodos sin hijos.'],
            ['Altura', 'Niveles hasta la hoja más profunda.'],
            ['Recorridos', 'Preorden, inorden, postorden y por niveles.']
        ],
        complexity: [
            ['Búsqueda', 'O(log n)', 'Árbol binario de búsqueda balanceado.'],
            ['Inserción', 'O(log n)', 'Balanceado; O(n) en el peor caso.'],
            ['Recorrido', 'O(n)', 'Visita todos los nodos.']
        ],
        advice: 'Elige un árbol cuando necesites jerarquía, búsquedas ordenadas o recorridos; usa un montículo si solo necesitas obtener repetidamente el menor o el mayor valor.',
        code: {
            python: `class Nodo:
    def __init__(self, valor):
        self.valor = valor
        self.izq = None
        self.der = None

def insertar(raiz, valor):
    if raiz is None:
        return Nodo(valor)
    if valor < raiz.valor:
        raiz.izq = insertar(raiz.izq, valor)
    else:
        raiz.der = insertar(raiz.der, valor)
    return raiz

raiz = None
for valor in [8, 3, 10, 1, 6]:
    raiz = insertar(raiz, valor)`,
            rust: `struct Nodo {
    valor: i32,
    izq: Option<Box<Nodo>>,
    der: Option<Box<Nodo>>,
}

fn insertar(raiz: &mut Option<Box<Nodo>>, valor: i32) {
    match raiz {
        None => *raiz = Some(Box::new(Nodo {
            valor, izq: None, der: None,
        })),
        Some(n) if valor < n.valor => insertar(&mut n.izq, valor),
        Some(n) => insertar(&mut n.der, valor),
    }
}

let mut raiz = None;
for valor in [8, 3, 10, 1, 6] {
    insertar(&mut raiz, valor);
}`,
            c: `#include <stdio.h>
#include <stdlib.h>
typedef struct Nodo {
    int valor;
    struct Nodo *izq, *der;
} Nodo;

Nodo* insertar(Nodo *raiz, int valor) {
    if (!raiz) {
        Nodo *n = malloc(sizeof(Nodo));
        n->valor = valor; n->izq = n->der = NULL;
        return n;
    }
    if (valor < raiz->valor) raiz->izq = insertar(raiz->izq, valor);
    else raiz->der = insertar(raiz->der, valor);
    return raiz;
}
int main(void) {
    Nodo *raiz = NULL;
    int valores[] = {8, 3, 10, 1, 6};
    for (int i = 0; i < 5; i++) raiz = insertar(raiz, valores[i]);
    return 0;
}`,
            java: `class Main {
    static class Nodo {
        int valor;
        Nodo izq, der;
        Nodo(int valor) { this.valor = valor; }
    }

    static Nodo insertar(Nodo raiz, int valor) {
        if (raiz == null) return new Nodo(valor);
        if (valor < raiz.valor) raiz.izq = insertar(raiz.izq, valor);
        else raiz.der = insertar(raiz.der, valor);
        return raiz;
    }

    public static void main(String[] args) {
        Nodo raiz = null;
        for (int valor : new int[]{8, 3, 10, 1, 6}) raiz = insertar(raiz, valor);
    }
}`
        }
    },
    grafos: {
        title: 'Gráfos',
        icon: 'bi-share',
        group: 'Estructuras de datos',
        lead: 'Red de vértices conectados por aristas que modela relaciones entre objetos.',
        body: [
            'Un grafo se define mediante un conjunto de vértices y otro de aristas. Puede ser no dirigido, cuando la conexión es bidireccional, o dirigido, cuando tiene sentido; también puede ser ponderado si cada arista lleva un costo. Se representan con una matriz de adyacencia —rápida para consultar una arista— o con listas de adyacencia —más eficiente en memoria para grafos dispersos—.',
            'Los recorridos fundamentales son BFS, por niveles, y DFS, en profundidad. Sirven para encontrar caminos, detectar ciclos, componentes conexas, ordenar dependencias y resolver problemas de rutas como Dijkstra o Floyd-Warshall.'
        ],
        facts: [
            ['Vértice', 'Objeto o nodo del grafo.'],
            ['Arista', 'Conexión entre dos vértices.'],
            ['Dirigido', 'Las aristas tienen dirección.'],
            ['Ponderado', 'Cada arista tiene un peso o costo.']
        ],
        complexity: [
            ['BFS / DFS', 'O(V + E)', 'Vértices más aristas.'],
            ['Matriz de adyacencia', 'O(1)', 'Consultar si existe una arista.'],
            ['Lista de adyacencia', 'O(V + E)', 'Espacio requerido.']
        ],
        advice: 'Representa relaciones many-to-many con grafos y elige listas de adyacencia cuando el grafo tenga pocas aristas en comparación con el número de vértices.',
        code: {
            python: `grafo = {
    "A": ["B", "C"], "B": ["D"], "C": ["E"],
    "D": [], "E": ["A"]
}

def dfs(vertice, visitados):
    if vertice in visitados:
        return
    visitados.add(vertice)
    print(vertice)
    for vecino in grafo[vertice]:
        dfs(vecino, visitados)

dfs("A", set())`,
            rust: `use std::collections::{HashMap, HashSet};

let mut grafo: HashMap<&str, Vec<&str>> = HashMap::new();
grafo.insert("A", vec!["B", "C"]);
grafo.insert("B", vec!["D"]);

fn dfs(v: &str, grafo: &HashMap<&str, Vec<&str>>, visitados: &mut HashSet<&str>) {
    if !visitados.insert(v) { return; }
    println!("{}", v);
    if let Some(vecinos) = grafo.get(v) {
        for &vecino in vecinos { dfs(vecino, grafo, visitados); }
    }
}
dfs("A", &grafo, &mut HashSet::new());`,
            c: `#include <stdio.h>
#define V 4
int grafo[V][V] = {
    {0, 1, 1, 0},
    {1, 0, 0, 1},
    {1, 0, 0, 1},
    {0, 1, 1, 0}
};
int visitado[V] = {0};

void dfs(int v) {
    visitado[v] = 1;
    printf("%d ", v);
    for (int i = 0; i < V; i++)
        if (grafo[v][i] && !visitado[i]) dfs(i);
}
int main(void) { dfs(0); return 0; }`,
            java: `import java.util.*;

class Main {
    static Map<String, List<String>> grafo = new HashMap<>();
    static Set<String> visitados = new HashSet<>();

    static void dfs(String v) {
        if (!visitados.add(v)) return;
        System.out.println(v);
        for (String vecino : grafo.getOrDefault(v, List.of())) dfs(vecino);
    }

    public static void main(String[] args) {
        grafo.put("A", List.of("B", "C"));
        grafo.put("B", List.of("D"));
        grafo.put("C", List.of("E"));
        grafo.put("D", List.of());
        grafo.put("E", List.of("A"));
        dfs("A");
    }
}`
        }
    },
    ordenamiento: {
        title: 'Métodos de ordenamiento',
        icon: 'bi-sort-down',
        group: 'Métodos de ordenamiento',
        lead: 'Algoritmos que reorganizan una colección siguiendo un criterio de comparación.',
        body: [
            'Ordenar consiste en disponer los elementos en una secuencia ascendente o descendente según una clave. Los métodos de comparación —burbuja, selección, inserción, merge sort, quick sort y heap sort— deciden el orden comparando pares de elementos; los métodos no basados en comparación, como counting sort o radix sort, aprovechan el rango de las claves.',
            'Para elegir un método considera la complejidad, si es estable —mantiene el orden relativo de elementos iguales—, si ordena en el mismo lugar —usa memoria constante— y si los datos están casi ordenados. Los algoritmos cuadráticos son aceptables en colecciones pequeñas; para datos grandes se prefieren los de O(n log n).'
        ],
        facts: [
            ['Complejidad', 'Tiempo en el peor, promedio y mejor caso.'],
            ['Estabilidad', 'Conserva el orden de elementos con clave igual.'],
            ['In-place', 'No requiere memoria adicional significativa.'],
            ['Adaptabilidad', 'Aprovecha que los datos ya están casi ordenados.']
        ],
        complexity: [
            ['Burbuja', 'O(n²)', 'O(n²)', 'O(n) si ya está ordenado'],
            ['Selección', 'O(n²)', 'O(n²)', 'O(n²)'],
            ['Quick sort', 'O(n log n)', 'O(n²)', 'O(n log n) promedio'],
            ['Merge sort', 'O(n log n)', 'O(n log n)', 'O(n log n)']
        ],
        advice: 'Para uso general recurre al algoritmo nativo del lenguaje; estudia burbuja y selección para comprender los fundamentos y quick sort para entender divide y vencerás.',
        code: {
            python: `datos = [5, 3, 8, 4, 2]
datos.sort()
print(datos)

datos_desc = sorted(datos, reverse=True)
print(datos_desc)`,
            rust: `let mut datos = [5, 3, 8, 4, 2];
datos.sort();
println!("{:?}", datos);

let mut descendente = datos.to_vec();
descendente.sort_by(|a, b| b.cmp(a));
println!("{:?}", descendente);`,
            c: `#include <stdio.h>
int comparar(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}
int main(void) {
    int datos[] = {5, 3, 8, 4, 2};
    int n = sizeof(datos) / sizeof(datos[0]);
    qsort(datos, n, sizeof(int), comparar);
    for (int i = 0; i < n; i++) printf("%d ", datos[i]);
    return 0;
}`,
            java: `int[] datos = {5, 3, 8, 4, 2};
Arrays.sort(datos);
System.out.println(Arrays.toString(datos));

Integer[] objetos = {5, 3, 8, 4, 2};
Arrays.sort(objetos, Comparator.reverseOrder());
System.out.println(Arrays.toString(objetos));`
        }
    },
    burbuja: {
        title: 'Ordenamiento en Burbuja',
        icon: 'bi-chat-dots',
        group: 'Métodos de ordenamiento',
        viz: 'burbuja',
        lead: 'Compara pares vecinos e intercambia los que estén en orden incorrecto.',
        body: [
            'El ordenamiento burbuja recorre la lista repetidamente. En cada pasada compara elementos vecinos y los intercambia si el mayor está antes que el menor. Después de cada pasada el elemento mayor «sube» a su posición final, por lo que la siguiente pasada puede ser más corta.',
            'Su ventaja es la simplicidad y que detecta si la lista ya está ordenada: si una pasada no realiza intercambios, el algoritmo termina. Su desventaja es el costo cuadrado, por lo que solo conviene en grupos pequeños o con fines didácticos.'
        ],
        facts: [
            ['Mecanismo', 'Intercambio de elementos vecinos.'],
            ['Estable', 'Conserva el orden de elementos equivalentes.'],
            ['In-place', 'Usa memoria auxiliar constante.'],
            ['Optimización', 'Detener si no hay intercambios.']
        ],
        complexity: [
            ['Mejor caso', 'O(n)', 'Lista ya ordenada.'],
            ['Caso promedio', 'O(n²)', 'Comparaciones y posibles intercambios.'],
            ['Peor caso', 'O(n²)', 'Lista en orden inverso.']
        ],
        advice: 'Úsalo para entender el concepto de intercambio o en listas muy pequeñas; evítalo con grandes volúmenes de datos.',
        code: {
            python: `def burbuja(datos):
    n = len(datos)
    for i in range(n - 1):
        intercambio = False
        for j in range(n - 1 - i):
            if datos[j] > datos[j + 1]:
                datos[j], datos[j + 1] = datos[j + 1], datos[j]
                intercambio = True
        if not intercambio:
            break
    return datos

print(burbuja([5, 3, 8, 4, 2]))`,
            rust: `fn burbuja(datos: &mut [i32]) {
    let n = datos.len();
    for i in 0..n.saturating_sub(1) {
        let mut intercambio = false;
        for j in 0..(n - 1 - i) {
            if datos[j] > datos[j + 1] {
                datos.swap(j, j + 1);
                intercambio = true;
            }
        }
        if !intercambio { break; }
    }
}

let mut datos = [5, 3, 8, 4, 2];
burbuja(&mut datos);
println!("{:?}", datos);`,
            c: `#include <stdio.h>
void burbuja(int datos[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int intercambio = 0;
        for (int j = 0; j < n - 1 - i; j++) {
            if (datos[j] > datos[j + 1]) {
                int temp = datos[j];
                datos[j] = datos[j + 1];
                datos[j + 1] = temp;
                intercambio = 1;
            }
        }
        if (!intercambio) break;
    }
}
int main(void) {
    int datos[] = {5, 3, 8, 4, 2};
    burbuja(datos, 5);
    for (int i = 0; i < 5; i++) printf("%d ", datos[i]);
    return 0;
}`,
            java: `import java.util.Arrays;

class Main {
    static void burbuja(int[] datos) {
        for (int i = 0; i < datos.length - 1; i++) {
            boolean intercambio = false;
            for (int j = 0; j < datos.length - 1 - i; j++) {
                if (datos[j] > datos[j + 1]) {
                    int temp = datos[j];
                    datos[j] = datos[j + 1];
                    datos[j + 1] = temp;
                    intercambio = true;
                }
            }
            if (!intercambio) break;
        }
    }

    public static void main(String[] args) {
        int[] datos = {5, 3, 8, 4, 2};
        burbuja(datos);
        System.out.println(Arrays.toString(datos));
    }
}`
        }
    },
    seleccion: {
        title: 'Ordenamiento por Selección',
        icon: 'bi-arrow-down-up',
        group: 'Métodos de ordenamiento',
        viz: 'seleccion',
        lead: 'Selecciona el menor elemento de la parte no ordenada y lo coloca al frente.',
        body: [
            'El ordenamiento por selección divide la lista en una zona ordenada y otra pendiente. En cada iteración busca el menor valor de la zona pendiente y lo intercambia con el primer elemento de esa zona. El número de comparaciones siempre es n por (n - 1) entre dos.',
            'Realiza como máximo n intercambios, menos que la burbuja, pero no es estable: al intercambiar elementos lejanos puede cambiar el orden relativo de claves repetidas. Tampoco aprovecha listas parcialmente ordenadas.'
        ],
        facts: [
            ['Mecanismo', 'Buscar el mínimo y colocarlo en su sitio.'],
            ['Intercambios', 'Como máximo n - 1.'],
            ['Inestable', 'Puede alterar el orden de elementos iguales.'],
            ['In-place', 'No necesita arreglos auxiliares.']
        ],
        complexity: [
            ['Mejor caso', 'O(n²)', 'Siempre busca el mínimo.'],
            ['Caso promedio', 'O(n²)', 'Comparaciones constantes en número.'],
            ['Peor caso', 'O(n²)', 'Independiente del orden inicial.']
        ],
        advice: 'Es útil cuando los intercambios son costosos, por ejemplo si se escriben registros grandes en disco, aunque en la mayoría de los casos se prefieren algoritmos O(n log n).',
        code: {
            python: `def seleccion(datos):
    n = len(datos)
    for i in range(n - 1):
        menor = i
        for j in range(i + 1, n):
            if datos[j] < datos[menor]:
                menor = j
        datos[i], datos[menor] = datos[menor], datos[i]
    return datos

print(seleccion([5, 3, 8, 4, 2]))`,
            rust: `fn seleccion(datos: &mut [i32]) {
    let n = datos.len();
    for i in 0..n.saturating_sub(1) {
        let mut menor = i;
        for j in (i + 1)..n {
            if datos[j] < datos[menor] { menor = j; }
        }
        datos.swap(i, menor);
    }
}

let mut datos = [5, 3, 8, 4, 2];
seleccion(&mut datos);
println!("{:?}", datos);`,
            c: `#include <stdio.h>
void seleccion(int datos[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int menor = i;
        for (int j = i + 1; j < n; j++) {
            if (datos[j] < datos[menor]) menor = j;
        }
        int temp = datos[i];
        datos[i] = datos[menor];
        datos[menor] = temp;
    }
}
int main(void) {
    int datos[] = {5, 3, 8, 4, 2};
    seleccion(datos, 5);
    for (int i = 0; i < 5; i++) printf("%d ", datos[i]);
    return 0;
}`,
            java: `import java.util.Arrays;

class Main {
    static void seleccion(int[] datos) {
        for (int i = 0; i < datos.length - 1; i++) {
            int menor = i;
            for (int j = i + 1; j < datos.length; j++) {
                if (datos[j] < datos[menor]) menor = j;
            }
            int temp = datos[i];
            datos[i] = datos[menor];
            datos[menor] = temp;
        }
    }

    public static void main(String[] args) {
        int[] datos = {5, 3, 8, 4, 2};
        seleccion(datos);
        System.out.println(Arrays.toString(datos));
    }
}`
        }
    },
    quicksort: {
        title: 'Ordenamiento Quick Sort',
        icon: 'bi-lightning-charge',
        group: 'Métodos de ordenamiento',
        viz: 'quicksort',
        lead: 'Divide y vencerás: elige un pivote, particiona y ordena recursivamente cada parte.',
        body: [
            'Quick sort selecciona un pivote, mueve los elementos menores a su izquierda y los mayores a su derecha. Después aplica el mismo procedimiento a cada partición hasta que los subarreglos tengan un elemento o ninguno. Toda la labor de ordenación ocurre durante la partición.',
            'Su rendimiento promedio es O(n log n) y suele ser muy rápido en la práctica por su buena localidad de memoria. El peor caso aparece si el pivote elegido es siempre el valor mínimo o máximo, por ejemplo en una lista ya ordenada; se mitiga eligiendo el pivote de forma aleatoria o como mediana de tres.'
        ],
        facts: [
            ['Pivote', 'Valor de referencia para particionar.'],
            ['Partición', 'Menores a la izquierda, mayores a la derecha.'],
            ['Recursión', 'Se aplica a cada subarreglo.'],
            ['Inestable', 'No garantiza el orden de claves repetidas.']
        ],
        complexity: [
            ['Mejor caso', 'O(n log n)', 'Particiones equilibradas.'],
            ['Caso promedio', 'O(n log n)', 'Pivotes representativos.'],
            ['Peor caso', 'O(n²)', 'Pivotes extremos repetidos.']
        ],
        advice: 'Es una buena opción de uso general cuando se acepta inestabilidad; para garantizar O(n log n) en el peor caso prefiere merge o heap sort.',
        code: {
            python: `def quicksort(datos):
    if len(datos) <= 1:
        return datos
    pivote = datos[len(datos) // 2]
    menores = [x for x in datos if x < pivote]
    iguales = [x for x in datos if x == pivote]
    mayores = [x for x in datos if x > pivote]
    return quicksort(menores) + iguales + quicksort(mayores)

print(quicksort([5, 3, 8, 4, 2]))`,
            rust: `fn particionar(datos: &mut [i32]) -> usize {
    let pivote = datos[datos.len() - 1];
    let mut i = 0;
    for j in 0..datos.len() - 1 {
        if datos[j] <= pivote {
            datos.swap(i, j);
            i += 1;
        }
    }
    datos.swap(i, datos.len() - 1);
    i
}

fn quicksort(datos: &mut [i32]) {
    if datos.len() <= 1 { return; }
    let p = particionar(datos);
    quicksort(&mut datos[..p]);
    quicksort(&mut datos[p + 1..]);
}

let mut datos = [5, 3, 8, 4, 2];
quicksort(&mut datos);
println!("{:?}", datos);`,
            c: `#include <stdio.h>
void quicksort(int datos[], int izq, int der) {
    int i = izq, j = der;
    int pivote = datos[(izq + der) / 2];
    while (i <= j) {
        while (datos[i] < pivote) i++;
        while (datos[j] > pivote) j--;
        if (i <= j) {
            int temp = datos[i];
            datos[i++] = datos[j];
            datos[j--] = temp;
        }
    }
    if (izq < j) quicksort(datos, izq, j);
    if (i < der) quicksort(datos, i, der);
}
int main(void) {
    int datos[] = {5, 3, 8, 4, 2};
    quicksort(datos, 0, 4);
    for (int i = 0; i < 5; i++) printf("%d ", datos[i]);
    return 0;
}`,
            java: `import java.util.Arrays;

class Main {
    static void quicksort(int[] datos, int izq, int der) {
        if (izq >= der) return;
        int pivote = datos[(izq + der) / 2];
        int i = izq, j = der;
        while (i <= j) {
            while (datos[i] < pivote) i++;
            while (datos[j] > pivote) j--;
            if (i <= j) {
                int temp = datos[i];
                datos[i++] = datos[j];
                datos[j--] = temp;
            }
        }
        quicksort(datos, izq, j);
        quicksort(datos, i, der);
    }

    public static void main(String[] args) {
        int[] datos = {5, 3, 8, 4, 2};
        quicksort(datos, 0, datos.length - 1);
        System.out.println(Arrays.toString(datos));
    }
}`
        }
    }
};

const FLAT_ORDER = GROUPS.flatMap(grupo => grupo.items);
let currentTopic = 'inicio';
let currentLang = localStorage.getItem('ed-lang') || 'python';

const navMarkup = () => GROUPS.map(grupo => `
      <div class="nav-group" data-group>
        <div class="nav-group-title">${grupo.title}</div>
        ${grupo.items.map(id => `
          <button type="button" class="nav-topic" data-topic="${id}">
            <span class="nav-tile"><i class="bi ${TOPICS[id].icon}"></i></span>
            <span>${TOPICS[id].title}</span>
          </button>`).join('')}
      </div>`).join('');

document.getElementById('sidebarNav').innerHTML = navMarkup();
document.getElementById('drawerNav').innerHTML = navMarkup();

function complexityMarkup(topic) {
    if (!topic.complexity) return '';
    const head = topic.complexityHead || ['Operación', 'Tiempo', 'Detalle'];
    return `
        <h2 class="section-title"><i class="bi bi-stopwatch text-primary"></i>Complejidad</h2>
        <div class="table-scroll">
          <table class="complexity-table">
            <thead><tr>${head.map(cell => `<th scope="col">${cell}</th>`).join('')}</tr></thead>
            <tbody>${topic.complexity.map(row => `<tr>${row.map(cell => `<td><code>${cell}</code></td>`).join('')}</tr>`).join('')}</tbody>
          </table>
        </div>`;
}

const VIZ_SPEED = 130;
let vizValues = createRandomValues();
let vizTimer = null;
let vizIterator = null;
let vizRunning = false;
let vizDone = false;

function createRandomValues(count = 15) {
    const values = new Set();
    while (values.size < count) {
        values.add(Math.floor(Math.random() * 95) + 5);
    }
    return [...values];
}

function shuffleValues(values) {
    const a = values.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function* bubbleViz(values) {
    const a = values.slice();
    const sorted = new Set();
    const n = a.length;
    for (let i = 0; i < n - 1; i++) {
        let swapped = false;
        for (let j = 0; j < n - 1 - i; j++) {
            yield { array: [...a], comparing: [j, j + 1], sorted: [...sorted] };
            if (a[j] > a[j + 1]) {
                [a[j], a[j + 1]] = [a[j + 1], a[j]];
                swapped = true;
                yield { array: [...a], swapping: [j, j + 1], sorted: [...sorted] };
            }
        }
        sorted.add(n - 1 - i);
        yield { array: [...a], sorted: [...sorted] };
        if (!swapped) break;
    }
    for (let i = 0; i < n; i++) sorted.add(i);
    yield { array: [...a], sorted: [...sorted] };
}

function* selectionViz(values) {
    const a = values.slice();
    const sorted = new Set();
    const n = a.length;
    for (let i = 0; i < n - 1; i++) {
        let min = i;
        for (let j = i + 1; j < n; j++) {
            yield { array: [...a], comparing: [min, j], sorted: [...sorted] };
            if (a[j] < a[min]) min = j;
        }
        if (min !== i) {
            [a[i], a[min]] = [a[min], a[i]];
            yield { array: [...a], swapping: [i, min], sorted: [...sorted] };
        }
        sorted.add(i);
        yield { array: [...a], sorted: [...sorted] };
    }
    for (let i = 0; i < n; i++) sorted.add(i);
    yield { array: [...a], sorted: [...sorted] };
}

function* quickViz(a, low, high, sorted) {
    if (low > high) return;
    const pivotValue = a[high];
    yield { array: [...a], pivot: [high], sorted: [...sorted] };
    let i = low;
    for (let j = low; j < high; j++) {
        yield { array: [...a], comparing: [j, high], pivot: [high], sorted: [...sorted] };
        if (a[j] <= pivotValue) {
            if (i !== j) {
                [a[i], a[j]] = [a[j], a[i]];
                yield { array: [...a], swapping: [i, j], pivot: [high], sorted: [...sorted] };
            }
            i++;
        }
    }
    if (i !== high) {
        [a[i], a[high]] = [a[high], a[i]];
        yield { array: [...a], swapping: [i, high], sorted: [...sorted] };
    }
    sorted.add(i);
    yield { array: [...a], sorted: [...sorted], pivot: [i] };
    yield* quickViz(a, low, i - 1, sorted);
    yield* quickViz(a, i + 1, high, sorted);
}

function createVizIterator(kind) {
    if (kind === 'burbuja') return bubbleViz(vizValues);
    if (kind === 'seleccion') return selectionViz(vizValues);
    if (kind === 'quicksort') return quickViz(vizValues.slice(), 0, vizValues.length - 1, new Set());
    return null;
}

function renderVizStep(step) {
    const stage = document.getElementById('vizStage');
    const values = document.getElementById('vizValues');
    if (!stage || !values) return;
    const max = Math.max(...step.array);
    stage.innerHTML = step.array.map((value, i) => {
        let state = '';
        if (step.sorted?.includes(i)) state = 'sorted';
        else if (step.swapping?.includes(i)) state = 'swap';
        else if (step.comparing?.includes(i)) state = 'compare';
        else if (step.pivot?.includes(i)) state = 'pivot';
        const height = Math.max(8, Math.round((value / max) * 100));
        return `<div class="viz-bar ${state}" style="height:${height}%" title="${value}"></div>`;
    }).join('');
    values.innerHTML = step.array.map(value => `<span>${value}</span>`).join('');
}

function updateVizControls() {
    const play = document.getElementById('vizPlay');
    if (!play) return;
    if (vizRunning) play.innerHTML = '<i class="bi bi-pause-fill me-1"></i>Pausar';
    else if (vizDone) play.innerHTML = '<i class="bi bi-arrow-repeat me-1"></i>Repetir';
    else play.innerHTML = '<i class="bi bi-play-fill me-1"></i>Iniciar';
}

function setVizStatus(text) {
    const status = document.getElementById('vizStatus');
    if (status) status.textContent = text;
}

function stopVizTimer() {
    if (vizTimer) {
        clearInterval(vizTimer);
        vizTimer = null;
    }
}

function stopViz() {
    stopVizTimer();
    vizRunning = false;
    vizDone = false;
    vizIterator = null;
}

function initViz() {
    stopViz();
    const card = document.getElementById('vizCard');
    if (!card) return;
    vizIterator = createVizIterator(card.dataset.viz);
    if (!vizIterator) return;
    renderVizStep({ array: [...vizValues], sorted: [] });
    setVizStatus('15 elementos · listo para ordenar');
    updateVizControls();
}

function resetViz() {
    vizValues = shuffleValues(vizValues);
    initViz();
    setVizStatus('Posiciones aleatorias · nuevo ejemplo');
}

function reorderViz() {
    vizValues = createRandomValues();
    initViz();
    setVizStatus('Valores aleatorios · nuevo ejemplo');
}

function stepViz() {
    if (!vizIterator || vizDone) return;
    const next = vizIterator.next();
    if (next.done) {
        vizDone = true;
        vizRunning = false;
        stopVizTimer();
        setVizStatus('¡Listo! Arreglo ordenado');
        updateVizControls();
        return;
    }
    renderVizStep(next.value);
    setVizStatus('Ordenando…');
}

function startViz() {
    if (!document.getElementById('vizCard')) return;
    if (!vizIterator || vizDone) initViz();
    if (!vizIterator) return;
    vizRunning = true;
    updateVizControls();
    setVizStatus('Ordenando…');
    stopVizTimer();
    vizTimer = setInterval(stepViz, VIZ_SPEED);
}

function toggleViz() {
    if (vizRunning) {
        vizRunning = false;
        stopVizTimer();
        setVizStatus('Pausado');
        updateVizControls();
    } else {
        startViz();
    }
}

function updateCode() {
    const block = document.getElementById('codeBlock');
    if (!block) return;
    block.textContent = TOPICS[currentTopic].code[currentLang];
    block.className = `language-${currentLang}`;
    block.removeAttribute('data-highlighted');
    if (window.hljs) hljs.highlightElement(block);
}

function renderTopic(id) {
    const topic = TOPICS[id] || TOPICS.inicio;
    currentTopic = topic.title === TOPICS.inicio.title ? 'inicio' : id;
    const index = FLAT_ORDER.indexOf(currentTopic);
    const prev = index > 0 ? FLAT_ORDER[index - 1] : null;
    const next = index < FLAT_ORDER.length - 1 ? FLAT_ORDER[index + 1] : null;
    const pagerButton = (target, direction) => target ? `
        <button type="button" class="pager-btn" data-topic="${target}">
          <i class="bi bi-arrow-${direction === 'prev' ? 'left' : 'right'} me-1"></i>${direction === 'prev' ? 'Anterior' : 'Siguiente'}: ${TOPICS[target].title}
        </button>` : '<span></span>';
    const vizMarkup = topic.viz ? `
        <h2 class="section-title"><i class="bi bi-play-circle text-primary"></i>Visualización</h2>
        <div class="viz-card" id="vizCard" data-viz="${topic.viz}">
          <div class="viz-stage" id="vizStage" role="img" aria-label="Visualización de ${topic.title} con 15 elementos"></div>
          <div class="viz-values" id="vizValues" aria-hidden="true"></div>
          <div class="viz-controls">
            <button type="button" class="viz-btn primary" id="vizPlay"><i class="bi bi-play-fill me-1"></i>Iniciar</button>
            <button type="button" class="viz-btn" id="vizStep"><i class="bi bi-skip-forward-fill me-1"></i>Paso</button>
            <button type="button" class="viz-btn" id="vizReset" title="Baraja las posiciones del arreglo actual"><i class="bi bi-arrow-counterclockwise me-1"></i>Reiniciar</button>
            <button type="button" class="viz-btn" id="vizShuffle" title="Genera un nuevo arreglo aleatorio"><i class="bi bi-shuffle me-1"></i>Reordenar</button>
            <span class="viz-status" id="vizStatus" aria-live="polite">15 elementos · listo para ordenar</span>
          </div>
          <div class="viz-legend">
            <span><i class="viz-dot compare"></i>Comparando</span>
            <span><i class="viz-dot swap"></i>Intercambio</span>
            ${topic.viz === 'quicksort' ? '<span><i class="viz-dot pivot"></i>Pivote</span>' : ''}
            <span><i class="viz-dot sorted"></i>Ordenado</span>
          </div>
        </div>` : '';

    document.getElementById('topicCard').innerHTML = `
        <nav aria-label="Ruta de navegación" class="mb-3">
          <ol class="breadcrumb small mb-0">
            <li class="breadcrumb-item"><button type="button" class="btn btn-link p-0 small" data-topic="inicio">Inicio</button></li>
            <li class="breadcrumb-item text-body-secondary">${topic.group}</li>
            <li class="breadcrumb-item active" aria-current="page">${topic.title}</li>
          </ol>
        </nav>
        <span class="topic-eyebrow"><i class="bi ${topic.icon}"></i>${topic.group}</span>
        <h1 class="topic-title">${topic.title}</h1>
        <p class="topic-lead">${topic.lead}</p>

        <h2 class="section-title"><i class="bi bi-journal-text text-primary"></i>Descripción</h2>
        ${topic.body.map(p => `<p>${p}</p>`).join('')}

        <h2 class="section-title"><i class="bi bi-stars text-primary"></i>Ideas clave</h2>
        <div class="fact-grid">
          ${topic.facts.map(fact => `<div class="fact"><i class="bi bi-check-circle-fill"></i><div><strong>${fact[0]}</strong><span>${fact[1]}</span></div></div>`).join('')}
        </div>

        ${complexityMarkup(topic)}

        ${vizMarkup}

        <h2 class="section-title"><i class="bi bi-code-slash text-primary"></i>Ejemplo en ${LANGUAGES[currentLang].label}</h2>
        <div class="code-card">
          <div class="code-head">
            <span class="code-dot"></span>
            <span>Implementación · ${topic.title}</span>
            <span class="code-badge" id="codeBadge">${LANGUAGES[currentLang].label}</span>
            <button type="button" class="copy-btn" id="copyBtn"><i class="bi bi-clipboard me-1"></i>Copiar</button>
          </div>
          <pre><code id="codeBlock"></code></pre>
        </div>

        <div class="callout mt-4"><i class="bi bi-lightbulb me-2"></i><strong>Consejo:</strong> ${topic.advice}</div>

        <div class="pager">
          ${pagerButton(prev, 'prev')}
          ${pagerButton(next, 'next')}
        </div>`;

    updateCode();
    document.querySelectorAll('.nav-topic').forEach(btn => {
        const active = btn.dataset.topic === currentTopic;
        btn.classList.toggle('active', active);
        if (active) btn.setAttribute('aria-current', 'page');
        else btn.removeAttribute('aria-current');
    });
    document.title = `${topic.title} | Tutorial de Estructuras de Datos | UPB`;
    initViz();
}

function setLanguage(lang) {
    if (!LANGUAGES[lang]) return;
    currentLang = lang;
    localStorage.setItem('ed-lang', lang);
    document.getElementById('langLabel').textContent = LANGUAGES[lang].label;
    document.getElementById('langShort').textContent = LANGUAGES[lang].short;
    document.querySelectorAll('#langOptions [data-lang]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });
    const heading = [...document.querySelectorAll('.section-title')].find(el => el.textContent.includes('Ejemplo en'));
    if (heading) heading.innerHTML = `<i class="bi bi-code-slash text-primary"></i>Ejemplo en ${LANGUAGES[lang].label}`;
    const badge = document.getElementById('codeBadge');
    if (badge) badge.textContent = LANGUAGES[lang].label;
    updateCode();
}

function filterNav(query, scopeId) {
    const text = query.trim().toLowerCase();
    document.querySelectorAll(`#${scopeId} [data-group]`).forEach(group => {
        let visible = 0;
        group.querySelectorAll('[data-topic]').forEach(btn => {
            const match = btn.textContent.toLowerCase().includes(text);
            btn.classList.toggle('d-none', !match);
            if (match) visible++;
        });
        group.classList.toggle('d-none', visible === 0);
    });
}

document.addEventListener('click', async event => {
    const topicBtn = event.target.closest('[data-topic]');
    if (topicBtn) {
        const id = topicBtn.dataset.topic;
        if (location.hash === `#/${id}`) renderTopic(id);
        else location.hash = `#/${id}`;
        const drawer = document.getElementById('navDrawer');
        if (drawer.classList.contains('show')) bootstrap.Offcanvas.getOrCreateInstance(drawer).hide();
        return;
    }
    const langBtn = event.target.closest('[data-lang]');
    if (langBtn) {
        setLanguage(langBtn.dataset.lang);
        return;
    }
    if (event.target.closest('#vizPlay')) {
        toggleViz();
        return;
    }
    if (event.target.closest('#vizStep')) {
        stepViz();
        return;
    }
    if (event.target.closest('#vizReset')) {
        resetViz();
        return;
    }
    if (event.target.closest('#vizShuffle')) {
        reorderViz();
        return;
    }
    if (event.target.closest('#copyBtn')) {
        const code = document.getElementById('codeBlock').textContent;
        try {
            await navigator.clipboard.writeText(code);
            bootstrap.Toast.getOrCreateInstance(document.getElementById('copyToast')).show();
        } catch (error) {
            const selection = window.getSelection();
            const range = document.createRange();
            range.selectNodeContents(document.getElementById('codeBlock'));
            selection.removeAllRanges();
            selection.addRange(range);
        }
    }
});

document.getElementById('sidebarSearch').addEventListener('input', e => filterNav(e.target.value, 'sidebarNav'));
document.getElementById('drawerSearch').addEventListener('input', e => filterNav(e.target.value, 'drawerNav'));

window.addEventListener('hashchange', () => {
    const id = location.hash.replace('#/', '');
    renderTopic(TOPICS[id] ? id : 'inicio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

setLanguage(currentLang);
renderTopic(location.hash.replace('#/', '') || 'inicio');
