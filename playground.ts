export type Prettify<T> = T extends infer R ? { [K in keyof R]: R[K] } : never;
export type UnionOf<T extends any[]> = T[number];

export const TABLES = {
  SALES_DETAILS: ["month_name", "year_value", "quarter_name"],
  PURCHASE_DETAILS: ["month_name", "invoice_no"],
} as const;

export type TABLE_TYPE = typeof TABLES;

export type TABLE_NAME = keyof TABLE_TYPE;

export type COLUMN_NAME<T extends TABLE_NAME> = UnionOf<[...TABLE_TYPE[T]]>;

type names = COLUMN_NAME<"SALES_DETAILS">;

class ListInput<T extends TABLE_NAME = any> {
  private tableName!: T;
  private columnName!: COLUMN_NAME<T>;

  constructor(tableName: T, columnName: COLUMN_NAME<T>) {
    this.tableName = tableName;
    this.columnName = columnName;
  }
}

const list = new ListInput<"SALES_DETAILS">("SALES_DETAILS", "quarter_name");

type UnionBuilder<T = {}> = {
  add: <NewValue>(K: NewValue) => UnionBuilder<T & NewValue>;
  value: Prettify<T>;
};

declare const objectBuilder: UnionBuilder;

const x = objectBuilder.add({ a: "new", b: "object" }).add({ c: "k" }).value;
