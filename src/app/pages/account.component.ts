import { Component, inject } from '@angular/core';
import {
  Router,
  RouterLink,
} from '@angular/router';

import { AuthService } from '../services/auth.service';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="page">
      @if (auth.user()) {
        <span>YOUR PROFILE</span>
        <h1>Hello, {{ auth.user()!.name }}.</h1>

        <div class="profile">
          <div class="avatar">
            {{
              auth.user()!.name
                .charAt(0)
                .toUpperCase()
            }}
          </div>

          <div>
            <small>EMAIL / USER ID</small>
            <strong>
              {{ auth.user()!.email }}
            </strong>
          </div>

          <div>
            <small>INTERNAL ID</small>
            <strong>{{ auth.user()!.id }}</strong>
          </div>

          <div>
            <small>CREATED</small>
            <strong>
              {{ auth.user()!.createdAt }}
            </strong>
          </div>
        </div>

        <div class="actions">
          <a
            class="primary-button"
            routerLink="/products"
          >
            Continue shopping
          </a>

          <button
            type="button"
            (click)="logout()"
          >
            Logout
          </button>
        </div>
      } @else {
        <div class="empty">
          <h1>You are not logged in.</h1>
          <a
            class="primary-button"
            routerLink="/login"
          >
            Login
          </a>
        </div>
      }
    </section>
  `,
  styles: [`
    .page {
      padding: 72px max(24px, 9vw);
    }

    .page > span {
      color: var(--brand);
      font-size: 12px;
      font-weight: 900;
      letter-spacing: .2em;
    }

    h1 {
      margin: 12px 0 38px;
      font-size: clamp(50px, 7vw, 82px);
      letter-spacing: -.065em;
    }

    .profile {
      max-width: 860px;
      padding: 34px;
      display: grid;
      grid-template-columns: 130px 1fr;
      gap: 25px 30px;
      align-items: center;
      border: 1px solid var(--border);
      border-radius: 28px;
      background: white;
    }

    .avatar {
      grid-row: 1 / 4;
      width: 110px;
      height: 110px;
      display: grid;
      place-items: center;
      border-radius: 30px;
      background:
        linear-gradient(
          135deg,
          #e9d5ff,
          #bfdbfe
        );
      color: var(--brand);
      font-size: 48px;
      font-weight: 900;
    }

    .profile div:not(.avatar) {
      display: grid;
      gap: 5px;
    }

    small {
      color: var(--muted);
      font-size: 10px;
      letter-spacing: .15em;
    }

    strong {
      overflow-wrap: anywhere;
    }

    .actions {
      margin-top: 28px;
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }

    button {
      padding: 13px 18px;
      border: 1px solid var(--border);
      border-radius: 11px;
      background: white;
      color: #b42318;
      font-weight: 800;
      cursor: pointer;
    }

    .empty {
      text-align: center;
    }

    @media (max-width: 620px) {
      .profile {
        grid-template-columns: 1fr;
      }

      .avatar {
        grid-row: auto;
      }
    }
  `],
})
export class AccountComponent {
  readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  logout(): void {
    this.auth.logout();
    void this.router.navigateByUrl('/');
  }
}
