import { ChangeDetectorRef, Component } from '@angular/core';
import { Account } from '../account';
import { Accountservice } from '../accountservice';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { ErrorResponse } from '../error-response';
import { isPlatformBrowser } from '@angular/common';
import { Inject, PLATFORM_ID } from '@angular/core';


@Component({
  selector: 'app-get-details',
  standalone: false,
  templateUrl: './get-details.html',
  styleUrl: './get-details.css',
})
export class GetDetails {

  details:Account | undefined;
  showBackButton: boolean = false;
  errorresp:ErrorResponse = {
    errorCode : "",
    message : ""
  }
  
constructor(
  private service: Accountservice,
  private route: ActivatedRoute,
  private router: Router,
  private cd: ChangeDetectorRef,
  @Inject(PLATFORM_ID) private platformId: Object
) {}

ngOnInit(): void {
  if (!isPlatformBrowser(this.platformId)) {
    // Skip authenticated fetches on the server
    return;
  }

  this.route.paramMap.subscribe((param) => {
    const id = Number(param.get('id'));
    this.getUserDetails(id);
  });
}


  getUserDetails(id:number):void{
    if (!Number.isFinite(id)) {
        this.errorresp = { errorCode: 'CLIENT-400', message: 'Invalid account ID' };
        this.showBackButton = false;
        return;
      }
    
      this.showBackButton = false;
      this.errorresp = { errorCode: '', message: '' };
    
      this.service.getDetails(id).subscribe({
        next: (resp: Account) => {
          this.details = resp;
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
  navigate():void{
    this.router.navigate(['/home']); 
  }
  }

