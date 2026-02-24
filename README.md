#  EXERCICES ANGULAR - GESTION DE BIBLIOTHÈQUE

##  Objectif Général

Construire progressivement une application de **gestion de bibliothèque en ligne** (Book Manager) en maîtrisant 13 concepts clés d'Angular.

Chaque exercice est **lié au précédent** et ajoute une nouvelle fonctionnalité.

---

##  Table des Matières

- [Structure de Données](#structure-de-données)
- [Exercice 1 : Data Binding](#exercice-1--data-binding)
- [Exercice 2 : Observables & HTTP](#exercice-2--observables--http)
- [Exercice 3 : BehaviorSubject](#exercice-3--behaviorsubject)
- [Exercice 4 : Signals Angular](#exercice-4--signals-angular)
- [Exercice 5 : Reactive Forms](#exercice-5--reactive-forms)
- [Exercice 6 : Template-driven Forms](#exercice-6--template-driven-forms)
- [Exercice 7 : HTTP Interceptors](#exercice-7--http-interceptors)
- [Exercice 8 : Guards](#exercice-8--guards)
- [Exercice 9 : Pipes](#exercice-9--pipes)
- [Exercice 10 : Routing & Lazy Loading](#exercice-10--routing--lazy-loading)
- [Exercice 11 : Communication entre Composants](#exercice-11--communication-entre-composants)
- [Exercice 12 : Resolvers](#exercice-12--resolvers)
- [Exercice 13 : NgRx (Bonus)](#exercice-13--ngrx-bonus)
- [Récapitulatif](#récapitulatif)

---

##  Structure de Données

### Interface Book
```typescript
interface Book {
  id: number;
  title: string;
  author: string;
  available: boolean;
  category: string;
  publishedYear: number;
  isbn?: string;
  rating?: number;
}
```

### Interface User
```typescript
interface User {
  id: number;
  username: string;
  password: string;
  token: string;
  role: 'admin' | 'user';
}
```

---

##  Exercice 1 : Data Binding

###  Concept
Interpolation, Property Binding, Event Binding, Two-way Binding

###  Énoncé
Créez un composant `book-list` qui affiche une liste de livres avec interactions de base.

###  Fonctionnalités attendues
1. Afficher une liste de **5 livres** (données en dur dans le composant)
2. Un **input** pour rechercher un livre par titre avec **two-way binding**
3. Un **compteur** affichant le nombre de caractères saisis (**interpolation**)
4. Un bouton "Rechercher" **désactivé** si l'input est vide (**property binding**)
5. Un bouton "Toggle disponibilité" pour chaque livre (**event binding**)
6. Afficher le **nombre total** de livres disponibles

###  Livrables
- `book-list.component.ts`
- `book-list.component.html`
- `book-list.component.css`

---

##  Exercice 2 : Observables & HTTP

###  Concept
HttpClient, Observables, subscribe, async pipe, operators RxJS

###  Énoncé
Créez un backend avec **JSON Server** et connectez votre application à une vraie API.

###  Fonctionnalités attendues
1. **Installer et configurer JSON Server**
2. Créer un fichier `db.json` avec au moins **10 livres**
3. Créer un service `BookService` avec les méthodes :
   - `getBooks(): Observable<Book[]>`
   - `addBook(book: Book): Observable<Book>`
   - `updateBook(id, book): Observable<Book>`
   - `deleteBook(id): Observable<void>`
4. Modifier le composant `book-list` pour charger les livres depuis l'API
5. Utiliser l'**async pipe** dans le template
6. Ajouter un **loader** pendant le chargement
7. Utiliser les **operators RxJS** : `map`, `tap`, `catchError`
8. Gérer les erreurs et afficher un message d'erreur

###  Structure db.json
```json
{
  "books": [
    {
      "id": 1,
      "title": "Clean Code",
      "author": "Robert Martin",
      "available": true,
      "category": "Programming",
      "publishedYear": 2008
    },
    {
      "id": 2,
      "title": "1984",
      "author": "George Orwell",
      "available": false,
      "category": "Fiction",
      "publishedYear": 1949
    }
  ]
}
```

###  Commandes
```bash
npm install -g json-server
json-server --watch db.json --port 3000
```

###  Livrables
- `book.service.ts`
- `db.json`
- `book-list.component.ts` (modifié)
- `book.model.ts`

###  Durée estimée
**4 heures**

---