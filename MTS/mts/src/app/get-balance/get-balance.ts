import { ChangeDetectorRef, Component } from '@angular/core';
import { Accountservice } from '../accountservice';
import { ActivatedRoute, Router } from '@angular/router';
import { ErrorResponse } from '../error-response';

@Component({
  selector: 'app-get-balance',
  standalone: false,
  templateUrl: './get-balance.html',
  styleUrls: ['./get-balance.css'],
})
export class GetBalance {
  balance: number = 0;
  showBackButton: boolean = false;

  errorresp : ErrorResponse = {
    errorCode : "",
    message : ""
  }

  constructor(
    private service: Accountservice,
    private route: ActivatedRoute,
    private router: Router,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((param)=>{
      var id = Number(param.get('id'));
      this.getUserBalance(id);
      this.cd.detectChanges();
    })


  }

  // get-balance.component.ts (component)
getUserBalance(id: number): void {
  // Guard invalid/NaN id
  if (!Number.isFinite(id)) {
    this.errorresp = { errorCode: 'CLIENT-400', message: 'Invalid account ID' };
    this.showBackButton = false;
    return;
  }

  this.showBackButton = false;
  this.errorresp = { errorCode: '', message: '' };

  this.service.getBalance(id).subscribe({
    next: (resp: number) => {
      this.balance = resp;
      this.showBackButton = true;
      this.cd.detectChanges();
    },
    error: (err: ErrorResponse) => {
      this.errorresp = err;
      console.log(this.errorresp);
      this.showBackButton = false;
      this.cd.detectChanges();
    }
  });
}
  navigate(): void {
    this.router.navigate(['/home']);
  }
}