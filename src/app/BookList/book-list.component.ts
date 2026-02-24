import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { BookService, Book } from './book.service';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './book-list.component.html',
  styleUrls: ['./book-list.component.css']
})
export class BookListComponent {
  searchTerm: string = '';
  books$: Observable<Book[]>;

  constructor(private bookService: BookService) {
    this.books$ = this.bookService.getBooks();
  }

  get characterCount(): number {
    return this.searchTerm.length;
  }

  countAvailable(books: Book[]): number {
    return books.filter(book => book.available).length;
  }

  toggleAvailability(book: Book): void {
    book.available = !book.available;
    this.bookService.updateBook(book.id, book).subscribe();
  }

  searchBooks(): void {
    console.log('Recherche pour:', this.searchTerm);
  }
}
