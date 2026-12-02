const ACCESS_DATA = {
  user: "AKhoi",
  key: "t?YE0QcS>P[rVgSXjWe5ywQ;Z:M;$K4ef{XbYw]5s0w;YVg#0-1(}`@hnjm5j{G",
};

export const DEV_TEST_CODE = import.meta.env.DEV ? ACCESS_DATA.key : "";

export function validateAccessCode(input: string): string {
  return input === ACCESS_DATA.key ? ACCESS_DATA.user : "";
}
