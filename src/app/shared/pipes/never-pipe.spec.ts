import { NeverPipe } from './never-pipe';

describe('NeverPipe', () => {
  it('create an instance', () => {
    const pipe = new NeverPipe();
    expect(pipe).toBeTruthy();
  });
});
