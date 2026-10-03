import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  Router,
  RouterLink,
} from '@angular/router';

import TwinalyzeAnalytics from '@twinalyze/web-analytics';

import { AuthService } from '../services/auth.service';

@Component({
  standalone: true,
  imports: [
    FormsModule,
    RouterLink,
  ],
  template: `
    <section class="auth-page">
      <div class="auth-copy">
        <span>WELCOME BACK</span>
        <h1>Continue your journey.</h1>
        <p>
          Login directly identifies the user with
          their normalized email address.
        </p>
      </div>

      <form (ngSubmit)="submit()">
        <label>
          Email address
          <input
            name="email"
            [(ngModel)]="email"
            type="email"
            required
          />
        </label>

        <label>
          Password
          <input
            name="password"
            [(ngModel)]="password"
            type="password"
            required
          />
        </label>

        <button type="submit">Login</button>

        <p>
          New to Velora?
          <a routerLink="/signup">
            Create an account
          </a>
        </p>
      </form>
    </section>
  `,
  styles: [`
    .auth-page {
      min-height: 690px;
      padding: 70px max(24px, 9vw);
      display: grid;
      grid-template-columns: 1fr 460px;
      gap: 80px;
      align-items: center;
      background:
        radial-gradient(
          circle at 90% 10%,
          #dbeafe,
          transparent 30%
        ),
        #fffdfa;
    }

    .auth-copy > span {
      color: var(--brand);
      font-size: 12px;
      font-weight: 900;
      letter-spacing: .2em;
    }

    h1 {
      max-width: 660px;
      margin: 14px 0;
      font-size: clamp(54px, 7vw, 88px);
      line-height: .96;
      letter-spacing: -.07em;
    }

    .auth-copy p {
      max-width: 560px;
      color: var(--muted);
      font-size: 18px;
      line-height: 1.7;
    }

    form {
      padding: 34px;
      border: 1px solid var(--border);
      border-radius: 26px;
      background: white;
      box-shadow: 0 30px 80px rgba(41,37,36,.09);
    }

    label {
      display: block;
      margin-bottom: 17px;
      color: #344054;
      font-size: 14px;
      font-weight: 700;
    }

    input {
      width: 100%;
      box-sizing: border-box;
      margin-top: 7px;
      padding: 14px;
      border: 1px solid var(--border);
      border-radius: 11px;
      font: inherit;
    }

    button {
      width: 100%;
      padding: 15px;
      border: 0;
      border-radius: 12px;
      background: var(--ink);
      color: white;
      font-weight: 800;
      cursor: pointer;
    }

    form p {
      margin-top: 20px;
      color: var(--muted);
      text-align: center;
    }

    form a {
      color: var(--brand);
      font-weight: 800;
    }

    @media (max-width: 850px) {
      .auth-page {
        grid-template-columns: 1fr;
      }
    }
  `],
})
export class LoginComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  email = 'tester@example.com';
  password = 'password123';

  submit(): void {
    const sessionUser = this.auth.login(
      this.email,
    );

    TwinalyzeAnalytics.identify(
      sessionUser.email,
      {
        name: sessionUser.name,
        internalUserId: sessionUser.id,
        accountType: 'customer',
        authenticationEvent: 'login',
        signupDate: sessionUser.createdAt,
        lastLoginAt:
          sessionUser.lastLoginAt,
      },
    );

    void this.router.navigateByUrl(
      '/account',
    );
  }
}
