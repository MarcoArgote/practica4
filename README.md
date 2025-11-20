# Aplicación Angular de Lista de Tareas

Una aplicación sencilla de lista de tareas (Todo App) desarrollada con Angular.

## ✨ Características

- ➕ Agregar nuevas tareas
- ✅ Marcar tareas como completadas
- ✏️ Editar tareas existentes
- 🗑️ Eliminar tareas
- 📊 Estadísticas de tareas (total, pendientes, completadas)
- 📱 Diseño responsive

## 🛠️ Tecnologías Utilizadas

- **Angular** 17 - Framework de desarrollo web
- **TypeScript** - Lenguaje de programación
- **RxJS** - Programación reactiva
- **CSS3** - Estilos y diseño responsive

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

### Requisitos del Sistema
- **Node.js** (versión 18.13 o superior)
- **npm** (versión 9 o superior)
- **Angular CLI** (versión 17 o superior)

### Verificar instalaciones
```bash
node --version
npm --version
ng version
```

### Instalar Angular CLI (si no está instalado)
```bash
npm install -g @angular/cli
```

## 🚀 Instalación y Configuración

### 1. Instalar dependencias
```bash
npm install
```

### 2. Ejecutar en modo desarrollo
```bash
npm start
# o alternativamente:
ng serve
```

### 3. Abrir en el navegador
La aplicación estará disponible en: `http://localhost:4200`

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── components/
│   │   ├── add-todo/          # Componente para agregar tareas
│   │   ├── todo-list/         # Lista de tareas
│   │   └── todo-item/         # Item individual de tarea
│   ├── models/
│   │   └── todo.model.ts      # Interface del modelo Todo
│   ├── services/
│   │   └── todo.service.ts    # Servicio para gestión de tareas
│   ├── app.component.*        # Componente principal
│   └── app.module.ts          # Módulo principal
├── assets/                    # Recursos estáticos
├── styles.css                 # Estilos globales
└── index.html                 # Archivo HTML principal
```

## 🎯 Conceptos de Angular Demostrados

### 1. **Componentes**
- `AppComponent`: Componente raíz de la aplicación
- `TodoListComponent`: Muestra la lista de tareas
- `TodoItemComponent`: Representa una tarea individual
- `AddTodoComponent`: Formulario para agregar nuevas tareas

### 2. **Servicios e Inyección de Dependencias**
- `TodoService`: Gestiona el estado de las tareas usando RxJS

### 3. **Data Binding**
- **Interpolación**: `{{ title }}`
- **Property Binding**: `[disabled]="!newTodoTitle.trim()"`
- **Event Binding**: `(click)="addTodo()"`
- **Two-way Binding**: `[(ngModel)]="newTodoTitle"`

### 4. **Directivas**
- **Estructurales**: `*ngFor`, `*ngIf`
- **Atributo**: `[class.completed]="todo.completed"`

### 5. **Pipes**
- `date`: Para formatear fechas

### 6. **Reactive Programming con RxJS**
- `BehaviorSubject` y `Observable` para gestión de estado
- Subscripciones y manejo de memoria

## 🎮 Comandos Útiles

```bash
# Desarrollo
npm start                    # Inicia servidor de desarrollo
npm run build               # Construye la aplicación para producción
npm run watch               # Construye y observa cambios
npm test                    # Ejecuta pruebas unitarias
npm run lint                # Ejecuta linter

# Angular CLI
ng generate component nombre    # Crea un nuevo componente
ng generate service nombre      # Crea un nuevo servicio
ng build --prod                # Construcción optimizada
ng test                        # Ejecuta pruebas
ng e2e                         # Pruebas end-to-end
```

## 📝 Funcionalidades de la Aplicación

### Agregar Tareas
- Escribe en el campo de entrada
- Presiona "Añadir" o Enter
- La tarea se agrega a la lista de pendientes

### Gestionar Tareas
- **Completar**: Click en el checkbox
- **Editar**: Click en el icono ✏️
- **Eliminar**: Click en el icono 🗑️
- **Guardar edición**: Enter o icono 💾
- **Cancelar edición**: Escape o icono ❌

### Estadísticas
- Total de tareas
- Tareas pendientes
- Tareas completadas

## 🔧 Personalización

### Agregar nuevas características
1. Crear nuevos componentes: `ng generate component mi-componente`
2. Agregar servicios: `ng generate service mi-servicio`
3. Modificar el modelo en `models/todo.model.ts`
4. Actualizar el servicio en `services/todo.service.ts`

### Modificar estilos
- Estilos globales: `src/styles.css`
- Estilos de componente: `*.component.css`

## 🌟 Próximos Pasos para Aprender Más

1. **Routing**: Agregar navegación entre páginas
2. **HTTP Client**: Conectar con una API REST
3. **Forms**: Implementar formularios reactivos
4. **Testing**: Escribir pruebas unitarias y e2e
5. **PWA**: Convertir en Progressive Web App
6. **State Management**: Implementar NgRx para aplicaciones complejas

## 📚 Recursos Adicionales

- [Documentación oficial de Angular](https://angular.io/docs)
- [Angular CLI](https://angular.io/cli)
- [RxJS](https://rxjs.dev/)
- [TypeScript](https://www.typescriptlang.org/)

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature: `git checkout -b feature/nueva-caracteristica`
3. Commit tus cambios: `git commit -m 'Agregar nueva característica'`
4. Push a la rama: `git push origin feature/nueva-caracteristica`
5. Abre un Pull Request

---

¡Disfruta aprendiendo Angular! 🚀