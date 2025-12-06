import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { User } from '../models/user';
import { UsersService } from '../services/users.service';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, switchMap, filter } from 'rxjs/operators';
import { MatIconModule } from '@angular/material/icon';
import { UserFormComponent } from '../user-form/user-form.component';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';


@Component({
  selector: 'app-user-table',
  imports: [MatTableModule, MatPaginator, MatSortModule, MatFormFieldModule, MatInputModule, ReactiveFormsModule, MatIconModule, UserFormComponent, MatSnackBarModule],
  templateUrl: './user-table.component.html',
  styleUrl: './user-table.component.scss'
})
export class UserTableComponent implements OnInit {
  userData: User[] = [];
  searchControl = new FormControl('');
  dataSource = new MatTableDataSource<User>([]);
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns: string[] = ['id', 'name', 'username', 'email', 'actions'];
  constructor(private userService: UsersService, private snackBar: MatSnackBar,) { }

  users: User[] = [];
  selectedUser: User | null = null; // For editing



  ngOnInit(): void {
    this.getTableData();
    this.searchControl.valueChanges.pipe(
      debounceTime(300),          // wait for user to stop typing
      distinctUntilChanged(),     // only act if value changed
      filter((term): term is string => term !== null && term !== ''),
      switchMap(term => this.userService.searchUsers(term)) // call API/service
    ).subscribe(users => this.dataSource.data = users);

  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  getTableData() {
    this.userService.getUsers().subscribe((users: User[]) => {
      this.userData = users;
      this.dataSource.data = this.userData;
    });
  }

  applyFilter(event: any) {
    const filterValue = event.target.value?.trim()?.toLowerCase();
    this.dataSource.filter = filterValue;
  }

  onEdit(user: User) {
    this.selectedUser = user;
  }

  onDelete(id: number) {
    this.userService.deleteUser(id).subscribe(() => {
      this.users = this.users.filter(u => u.id !== id);
      this.showSuccess('User deleted successfully');
    });
  }

  onFormSubmit(user: User) {
  if (user.id) {
    this.userService.updateUser(user.id, user).subscribe(updated => {
      const idx = this.users.findIndex(u => u.id === updated.id);
      if (idx !== -1) {
        this.users[idx] = updated;
        this.dataSource.data = [...this.users];  
      }
      this.showSuccess('User updated successfully');
    });
  } else {
    this.userService.addUser(user).subscribe(newUser => {
      this.users.push(newUser);
      this.dataSource.data = [...this.users];     
      this.showSuccess('User added successfully');
    });
  }
}
  private showSuccess(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
       horizontalPosition: 'right',
      verticalPosition: 'top',
      panelClass: ['success-snackbar']
    });
  }

}
