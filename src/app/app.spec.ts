import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  let app: App;
  beforeEach(async () => {
    app = new App();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it.only('should have initial balance 1000', async () => {
    expect(app.balance).toBe(1000);
    //expect(compiled.querySelector('h1')?.textContent).toContain('Hello, Student_app');
  }); 
  it('should have deposit 1000', async () => {
    app.deposit(1000);
    expect(app.balance).toBe(2500);
  });
});
