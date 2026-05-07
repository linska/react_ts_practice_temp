import type {Category} from "./Category.ts";
import type {User} from "./User.ts";

type Product = {
  id: number;
  name: string;
  categoryId: number;
}

type ProductAggregated = Product & {
  category: Category | null;
  user: User | null;
}

export type { Product, ProductAggregated };