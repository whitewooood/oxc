// TS1228: A type predicate is only allowed in return type position for functions and methods.
function f(): (this is string) {
  return true as any;
}
function g(): Array<this is string> {
  return [] as any;
}
type T = () => (this is string);
type U = () => Array<this is string>;
interface I {
  get p(): this is string;
}
