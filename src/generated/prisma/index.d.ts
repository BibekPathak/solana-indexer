
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Transaction
 * 
 */
export type Transaction = $Result.DefaultSelection<Prisma.$TransactionPayload>
/**
 * Model LargeTransfer
 * 
 */
export type LargeTransfer = $Result.DefaultSelection<Prisma.$LargeTransferPayload>
/**
 * Model Memo
 * 
 */
export type Memo = $Result.DefaultSelection<Prisma.$MemoPayload>
/**
 * Model AccountSnapshot
 * 
 */
export type AccountSnapshot = $Result.DefaultSelection<Prisma.$AccountSnapshotPayload>
/**
 * Model FailedTransaction
 * 
 */
export type FailedTransaction = $Result.DefaultSelection<Prisma.$FailedTransactionPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const TxStatus: {
  SUCCESS: 'SUCCESS',
  FAILED: 'FAILED'
};

export type TxStatus = (typeof TxStatus)[keyof typeof TxStatus]

}

export type TxStatus = $Enums.TxStatus

export const TxStatus: typeof $Enums.TxStatus

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Transactions
 * const transactions = await prisma.transaction.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Transactions
   * const transactions = await prisma.transaction.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.transaction`: Exposes CRUD operations for the **Transaction** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Transactions
    * const transactions = await prisma.transaction.findMany()
    * ```
    */
  get transaction(): Prisma.TransactionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.largeTransfer`: Exposes CRUD operations for the **LargeTransfer** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more LargeTransfers
    * const largeTransfers = await prisma.largeTransfer.findMany()
    * ```
    */
  get largeTransfer(): Prisma.LargeTransferDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.memo`: Exposes CRUD operations for the **Memo** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Memos
    * const memos = await prisma.memo.findMany()
    * ```
    */
  get memo(): Prisma.MemoDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.accountSnapshot`: Exposes CRUD operations for the **AccountSnapshot** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AccountSnapshots
    * const accountSnapshots = await prisma.accountSnapshot.findMany()
    * ```
    */
  get accountSnapshot(): Prisma.AccountSnapshotDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.failedTransaction`: Exposes CRUD operations for the **FailedTransaction** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FailedTransactions
    * const failedTransactions = await prisma.failedTransaction.findMany()
    * ```
    */
  get failedTransaction(): Prisma.FailedTransactionDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.14.0
   * Query Engine version: 717184b7b35ea05dfa71a3236b7af656013e1e49
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Transaction: 'Transaction',
    LargeTransfer: 'LargeTransfer',
    Memo: 'Memo',
    AccountSnapshot: 'AccountSnapshot',
    FailedTransaction: 'FailedTransaction'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "transaction" | "largeTransfer" | "memo" | "accountSnapshot" | "failedTransaction"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Transaction: {
        payload: Prisma.$TransactionPayload<ExtArgs>
        fields: Prisma.TransactionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TransactionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TransactionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>
          }
          findFirst: {
            args: Prisma.TransactionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TransactionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>
          }
          findMany: {
            args: Prisma.TransactionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>[]
          }
          create: {
            args: Prisma.TransactionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>
          }
          createMany: {
            args: Prisma.TransactionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TransactionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>[]
          }
          delete: {
            args: Prisma.TransactionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>
          }
          update: {
            args: Prisma.TransactionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>
          }
          deleteMany: {
            args: Prisma.TransactionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TransactionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TransactionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>[]
          }
          upsert: {
            args: Prisma.TransactionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>
          }
          aggregate: {
            args: Prisma.TransactionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTransaction>
          }
          groupBy: {
            args: Prisma.TransactionGroupByArgs<ExtArgs>
            result: $Utils.Optional<TransactionGroupByOutputType>[]
          }
          count: {
            args: Prisma.TransactionCountArgs<ExtArgs>
            result: $Utils.Optional<TransactionCountAggregateOutputType> | number
          }
        }
      }
      LargeTransfer: {
        payload: Prisma.$LargeTransferPayload<ExtArgs>
        fields: Prisma.LargeTransferFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LargeTransferFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LargeTransferPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LargeTransferFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LargeTransferPayload>
          }
          findFirst: {
            args: Prisma.LargeTransferFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LargeTransferPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LargeTransferFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LargeTransferPayload>
          }
          findMany: {
            args: Prisma.LargeTransferFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LargeTransferPayload>[]
          }
          create: {
            args: Prisma.LargeTransferCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LargeTransferPayload>
          }
          createMany: {
            args: Prisma.LargeTransferCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.LargeTransferCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LargeTransferPayload>[]
          }
          delete: {
            args: Prisma.LargeTransferDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LargeTransferPayload>
          }
          update: {
            args: Prisma.LargeTransferUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LargeTransferPayload>
          }
          deleteMany: {
            args: Prisma.LargeTransferDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.LargeTransferUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.LargeTransferUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LargeTransferPayload>[]
          }
          upsert: {
            args: Prisma.LargeTransferUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LargeTransferPayload>
          }
          aggregate: {
            args: Prisma.LargeTransferAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLargeTransfer>
          }
          groupBy: {
            args: Prisma.LargeTransferGroupByArgs<ExtArgs>
            result: $Utils.Optional<LargeTransferGroupByOutputType>[]
          }
          count: {
            args: Prisma.LargeTransferCountArgs<ExtArgs>
            result: $Utils.Optional<LargeTransferCountAggregateOutputType> | number
          }
        }
      }
      Memo: {
        payload: Prisma.$MemoPayload<ExtArgs>
        fields: Prisma.MemoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MemoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MemoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemoPayload>
          }
          findFirst: {
            args: Prisma.MemoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MemoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemoPayload>
          }
          findMany: {
            args: Prisma.MemoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemoPayload>[]
          }
          create: {
            args: Prisma.MemoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemoPayload>
          }
          createMany: {
            args: Prisma.MemoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MemoCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemoPayload>[]
          }
          delete: {
            args: Prisma.MemoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemoPayload>
          }
          update: {
            args: Prisma.MemoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemoPayload>
          }
          deleteMany: {
            args: Prisma.MemoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MemoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MemoUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemoPayload>[]
          }
          upsert: {
            args: Prisma.MemoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemoPayload>
          }
          aggregate: {
            args: Prisma.MemoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMemo>
          }
          groupBy: {
            args: Prisma.MemoGroupByArgs<ExtArgs>
            result: $Utils.Optional<MemoGroupByOutputType>[]
          }
          count: {
            args: Prisma.MemoCountArgs<ExtArgs>
            result: $Utils.Optional<MemoCountAggregateOutputType> | number
          }
        }
      }
      AccountSnapshot: {
        payload: Prisma.$AccountSnapshotPayload<ExtArgs>
        fields: Prisma.AccountSnapshotFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AccountSnapshotFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountSnapshotPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AccountSnapshotFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountSnapshotPayload>
          }
          findFirst: {
            args: Prisma.AccountSnapshotFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountSnapshotPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AccountSnapshotFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountSnapshotPayload>
          }
          findMany: {
            args: Prisma.AccountSnapshotFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountSnapshotPayload>[]
          }
          create: {
            args: Prisma.AccountSnapshotCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountSnapshotPayload>
          }
          createMany: {
            args: Prisma.AccountSnapshotCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AccountSnapshotCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountSnapshotPayload>[]
          }
          delete: {
            args: Prisma.AccountSnapshotDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountSnapshotPayload>
          }
          update: {
            args: Prisma.AccountSnapshotUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountSnapshotPayload>
          }
          deleteMany: {
            args: Prisma.AccountSnapshotDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AccountSnapshotUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AccountSnapshotUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountSnapshotPayload>[]
          }
          upsert: {
            args: Prisma.AccountSnapshotUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountSnapshotPayload>
          }
          aggregate: {
            args: Prisma.AccountSnapshotAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAccountSnapshot>
          }
          groupBy: {
            args: Prisma.AccountSnapshotGroupByArgs<ExtArgs>
            result: $Utils.Optional<AccountSnapshotGroupByOutputType>[]
          }
          count: {
            args: Prisma.AccountSnapshotCountArgs<ExtArgs>
            result: $Utils.Optional<AccountSnapshotCountAggregateOutputType> | number
          }
        }
      }
      FailedTransaction: {
        payload: Prisma.$FailedTransactionPayload<ExtArgs>
        fields: Prisma.FailedTransactionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FailedTransactionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FailedTransactionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FailedTransactionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FailedTransactionPayload>
          }
          findFirst: {
            args: Prisma.FailedTransactionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FailedTransactionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FailedTransactionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FailedTransactionPayload>
          }
          findMany: {
            args: Prisma.FailedTransactionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FailedTransactionPayload>[]
          }
          create: {
            args: Prisma.FailedTransactionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FailedTransactionPayload>
          }
          createMany: {
            args: Prisma.FailedTransactionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FailedTransactionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FailedTransactionPayload>[]
          }
          delete: {
            args: Prisma.FailedTransactionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FailedTransactionPayload>
          }
          update: {
            args: Prisma.FailedTransactionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FailedTransactionPayload>
          }
          deleteMany: {
            args: Prisma.FailedTransactionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FailedTransactionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.FailedTransactionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FailedTransactionPayload>[]
          }
          upsert: {
            args: Prisma.FailedTransactionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FailedTransactionPayload>
          }
          aggregate: {
            args: Prisma.FailedTransactionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFailedTransaction>
          }
          groupBy: {
            args: Prisma.FailedTransactionGroupByArgs<ExtArgs>
            result: $Utils.Optional<FailedTransactionGroupByOutputType>[]
          }
          count: {
            args: Prisma.FailedTransactionCountArgs<ExtArgs>
            result: $Utils.Optional<FailedTransactionCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    transaction?: TransactionOmit
    largeTransfer?: LargeTransferOmit
    memo?: MemoOmit
    accountSnapshot?: AccountSnapshotOmit
    failedTransaction?: FailedTransactionOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type TransactionCountOutputType
   */

  export type TransactionCountOutputType = {
    largeTransfers: number
    memos: number
  }

  export type TransactionCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    largeTransfers?: boolean | TransactionCountOutputTypeCountLargeTransfersArgs
    memos?: boolean | TransactionCountOutputTypeCountMemosArgs
  }

  // Custom InputTypes
  /**
   * TransactionCountOutputType without action
   */
  export type TransactionCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionCountOutputType
     */
    select?: TransactionCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TransactionCountOutputType without action
   */
  export type TransactionCountOutputTypeCountLargeTransfersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LargeTransferWhereInput
  }

  /**
   * TransactionCountOutputType without action
   */
  export type TransactionCountOutputTypeCountMemosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MemoWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Transaction
   */

  export type AggregateTransaction = {
    _count: TransactionCountAggregateOutputType | null
    _avg: TransactionAvgAggregateOutputType | null
    _sum: TransactionSumAggregateOutputType | null
    _min: TransactionMinAggregateOutputType | null
    _max: TransactionMaxAggregateOutputType | null
  }

  export type TransactionAvgAggregateOutputType = {
    id: number | null
    slot: number | null
    feeLamports: number | null
    computeUnits: number | null
    numInstructions: number | null
  }

  export type TransactionSumAggregateOutputType = {
    id: bigint | null
    slot: bigint | null
    feeLamports: bigint | null
    computeUnits: bigint | null
    numInstructions: number | null
  }

  export type TransactionMinAggregateOutputType = {
    id: bigint | null
    signature: string | null
    slot: bigint | null
    blockTime: Date | null
    feeLamports: bigint | null
    status: $Enums.TxStatus | null
    error: string | null
    computeUnits: bigint | null
    numInstructions: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TransactionMaxAggregateOutputType = {
    id: bigint | null
    signature: string | null
    slot: bigint | null
    blockTime: Date | null
    feeLamports: bigint | null
    status: $Enums.TxStatus | null
    error: string | null
    computeUnits: bigint | null
    numInstructions: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TransactionCountAggregateOutputType = {
    id: number
    signature: number
    slot: number
    blockTime: number
    feeLamports: number
    status: number
    error: number
    computeUnits: number
    numInstructions: number
    preBalances: number
    postBalances: number
    accountKeys: number
    programIds: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type TransactionAvgAggregateInputType = {
    id?: true
    slot?: true
    feeLamports?: true
    computeUnits?: true
    numInstructions?: true
  }

  export type TransactionSumAggregateInputType = {
    id?: true
    slot?: true
    feeLamports?: true
    computeUnits?: true
    numInstructions?: true
  }

  export type TransactionMinAggregateInputType = {
    id?: true
    signature?: true
    slot?: true
    blockTime?: true
    feeLamports?: true
    status?: true
    error?: true
    computeUnits?: true
    numInstructions?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TransactionMaxAggregateInputType = {
    id?: true
    signature?: true
    slot?: true
    blockTime?: true
    feeLamports?: true
    status?: true
    error?: true
    computeUnits?: true
    numInstructions?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TransactionCountAggregateInputType = {
    id?: true
    signature?: true
    slot?: true
    blockTime?: true
    feeLamports?: true
    status?: true
    error?: true
    computeUnits?: true
    numInstructions?: true
    preBalances?: true
    postBalances?: true
    accountKeys?: true
    programIds?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type TransactionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Transaction to aggregate.
     */
    where?: TransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Transactions to fetch.
     */
    orderBy?: TransactionOrderByWithRelationInput | TransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Transactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Transactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Transactions
    **/
    _count?: true | TransactionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TransactionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TransactionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TransactionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TransactionMaxAggregateInputType
  }

  export type GetTransactionAggregateType<T extends TransactionAggregateArgs> = {
        [P in keyof T & keyof AggregateTransaction]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTransaction[P]>
      : GetScalarType<T[P], AggregateTransaction[P]>
  }




  export type TransactionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TransactionWhereInput
    orderBy?: TransactionOrderByWithAggregationInput | TransactionOrderByWithAggregationInput[]
    by: TransactionScalarFieldEnum[] | TransactionScalarFieldEnum
    having?: TransactionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TransactionCountAggregateInputType | true
    _avg?: TransactionAvgAggregateInputType
    _sum?: TransactionSumAggregateInputType
    _min?: TransactionMinAggregateInputType
    _max?: TransactionMaxAggregateInputType
  }

  export type TransactionGroupByOutputType = {
    id: bigint
    signature: string
    slot: bigint
    blockTime: Date | null
    feeLamports: bigint
    status: $Enums.TxStatus
    error: string | null
    computeUnits: bigint | null
    numInstructions: number | null
    preBalances: JsonValue | null
    postBalances: JsonValue | null
    accountKeys: JsonValue | null
    programIds: JsonValue | null
    createdAt: Date
    updatedAt: Date
    _count: TransactionCountAggregateOutputType | null
    _avg: TransactionAvgAggregateOutputType | null
    _sum: TransactionSumAggregateOutputType | null
    _min: TransactionMinAggregateOutputType | null
    _max: TransactionMaxAggregateOutputType | null
  }

  type GetTransactionGroupByPayload<T extends TransactionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TransactionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TransactionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TransactionGroupByOutputType[P]>
            : GetScalarType<T[P], TransactionGroupByOutputType[P]>
        }
      >
    >


  export type TransactionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    signature?: boolean
    slot?: boolean
    blockTime?: boolean
    feeLamports?: boolean
    status?: boolean
    error?: boolean
    computeUnits?: boolean
    numInstructions?: boolean
    preBalances?: boolean
    postBalances?: boolean
    accountKeys?: boolean
    programIds?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    largeTransfers?: boolean | Transaction$largeTransfersArgs<ExtArgs>
    memos?: boolean | Transaction$memosArgs<ExtArgs>
    failure?: boolean | Transaction$failureArgs<ExtArgs>
    _count?: boolean | TransactionCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["transaction"]>

  export type TransactionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    signature?: boolean
    slot?: boolean
    blockTime?: boolean
    feeLamports?: boolean
    status?: boolean
    error?: boolean
    computeUnits?: boolean
    numInstructions?: boolean
    preBalances?: boolean
    postBalances?: boolean
    accountKeys?: boolean
    programIds?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["transaction"]>

  export type TransactionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    signature?: boolean
    slot?: boolean
    blockTime?: boolean
    feeLamports?: boolean
    status?: boolean
    error?: boolean
    computeUnits?: boolean
    numInstructions?: boolean
    preBalances?: boolean
    postBalances?: boolean
    accountKeys?: boolean
    programIds?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["transaction"]>

  export type TransactionSelectScalar = {
    id?: boolean
    signature?: boolean
    slot?: boolean
    blockTime?: boolean
    feeLamports?: boolean
    status?: boolean
    error?: boolean
    computeUnits?: boolean
    numInstructions?: boolean
    preBalances?: boolean
    postBalances?: boolean
    accountKeys?: boolean
    programIds?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type TransactionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "signature" | "slot" | "blockTime" | "feeLamports" | "status" | "error" | "computeUnits" | "numInstructions" | "preBalances" | "postBalances" | "accountKeys" | "programIds" | "createdAt" | "updatedAt", ExtArgs["result"]["transaction"]>
  export type TransactionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    largeTransfers?: boolean | Transaction$largeTransfersArgs<ExtArgs>
    memos?: boolean | Transaction$memosArgs<ExtArgs>
    failure?: boolean | Transaction$failureArgs<ExtArgs>
    _count?: boolean | TransactionCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TransactionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type TransactionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $TransactionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Transaction"
    objects: {
      largeTransfers: Prisma.$LargeTransferPayload<ExtArgs>[]
      memos: Prisma.$MemoPayload<ExtArgs>[]
      failure: Prisma.$FailedTransactionPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: bigint
      signature: string
      slot: bigint
      blockTime: Date | null
      feeLamports: bigint
      status: $Enums.TxStatus
      error: string | null
      computeUnits: bigint | null
      numInstructions: number | null
      preBalances: Prisma.JsonValue | null
      postBalances: Prisma.JsonValue | null
      accountKeys: Prisma.JsonValue | null
      programIds: Prisma.JsonValue | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["transaction"]>
    composites: {}
  }

  type TransactionGetPayload<S extends boolean | null | undefined | TransactionDefaultArgs> = $Result.GetResult<Prisma.$TransactionPayload, S>

  type TransactionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TransactionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TransactionCountAggregateInputType | true
    }

  export interface TransactionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Transaction'], meta: { name: 'Transaction' } }
    /**
     * Find zero or one Transaction that matches the filter.
     * @param {TransactionFindUniqueArgs} args - Arguments to find a Transaction
     * @example
     * // Get one Transaction
     * const transaction = await prisma.transaction.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TransactionFindUniqueArgs>(args: SelectSubset<T, TransactionFindUniqueArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Transaction that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TransactionFindUniqueOrThrowArgs} args - Arguments to find a Transaction
     * @example
     * // Get one Transaction
     * const transaction = await prisma.transaction.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TransactionFindUniqueOrThrowArgs>(args: SelectSubset<T, TransactionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Transaction that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionFindFirstArgs} args - Arguments to find a Transaction
     * @example
     * // Get one Transaction
     * const transaction = await prisma.transaction.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TransactionFindFirstArgs>(args?: SelectSubset<T, TransactionFindFirstArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Transaction that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionFindFirstOrThrowArgs} args - Arguments to find a Transaction
     * @example
     * // Get one Transaction
     * const transaction = await prisma.transaction.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TransactionFindFirstOrThrowArgs>(args?: SelectSubset<T, TransactionFindFirstOrThrowArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Transactions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Transactions
     * const transactions = await prisma.transaction.findMany()
     * 
     * // Get first 10 Transactions
     * const transactions = await prisma.transaction.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const transactionWithIdOnly = await prisma.transaction.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TransactionFindManyArgs>(args?: SelectSubset<T, TransactionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Transaction.
     * @param {TransactionCreateArgs} args - Arguments to create a Transaction.
     * @example
     * // Create one Transaction
     * const Transaction = await prisma.transaction.create({
     *   data: {
     *     // ... data to create a Transaction
     *   }
     * })
     * 
     */
    create<T extends TransactionCreateArgs>(args: SelectSubset<T, TransactionCreateArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Transactions.
     * @param {TransactionCreateManyArgs} args - Arguments to create many Transactions.
     * @example
     * // Create many Transactions
     * const transaction = await prisma.transaction.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TransactionCreateManyArgs>(args?: SelectSubset<T, TransactionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Transactions and returns the data saved in the database.
     * @param {TransactionCreateManyAndReturnArgs} args - Arguments to create many Transactions.
     * @example
     * // Create many Transactions
     * const transaction = await prisma.transaction.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Transactions and only return the `id`
     * const transactionWithIdOnly = await prisma.transaction.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TransactionCreateManyAndReturnArgs>(args?: SelectSubset<T, TransactionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Transaction.
     * @param {TransactionDeleteArgs} args - Arguments to delete one Transaction.
     * @example
     * // Delete one Transaction
     * const Transaction = await prisma.transaction.delete({
     *   where: {
     *     // ... filter to delete one Transaction
     *   }
     * })
     * 
     */
    delete<T extends TransactionDeleteArgs>(args: SelectSubset<T, TransactionDeleteArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Transaction.
     * @param {TransactionUpdateArgs} args - Arguments to update one Transaction.
     * @example
     * // Update one Transaction
     * const transaction = await prisma.transaction.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TransactionUpdateArgs>(args: SelectSubset<T, TransactionUpdateArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Transactions.
     * @param {TransactionDeleteManyArgs} args - Arguments to filter Transactions to delete.
     * @example
     * // Delete a few Transactions
     * const { count } = await prisma.transaction.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TransactionDeleteManyArgs>(args?: SelectSubset<T, TransactionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Transactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Transactions
     * const transaction = await prisma.transaction.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TransactionUpdateManyArgs>(args: SelectSubset<T, TransactionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Transactions and returns the data updated in the database.
     * @param {TransactionUpdateManyAndReturnArgs} args - Arguments to update many Transactions.
     * @example
     * // Update many Transactions
     * const transaction = await prisma.transaction.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Transactions and only return the `id`
     * const transactionWithIdOnly = await prisma.transaction.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TransactionUpdateManyAndReturnArgs>(args: SelectSubset<T, TransactionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Transaction.
     * @param {TransactionUpsertArgs} args - Arguments to update or create a Transaction.
     * @example
     * // Update or create a Transaction
     * const transaction = await prisma.transaction.upsert({
     *   create: {
     *     // ... data to create a Transaction
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Transaction we want to update
     *   }
     * })
     */
    upsert<T extends TransactionUpsertArgs>(args: SelectSubset<T, TransactionUpsertArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Transactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionCountArgs} args - Arguments to filter Transactions to count.
     * @example
     * // Count the number of Transactions
     * const count = await prisma.transaction.count({
     *   where: {
     *     // ... the filter for the Transactions we want to count
     *   }
     * })
    **/
    count<T extends TransactionCountArgs>(
      args?: Subset<T, TransactionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TransactionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Transaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TransactionAggregateArgs>(args: Subset<T, TransactionAggregateArgs>): Prisma.PrismaPromise<GetTransactionAggregateType<T>>

    /**
     * Group by Transaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TransactionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TransactionGroupByArgs['orderBy'] }
        : { orderBy?: TransactionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TransactionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTransactionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Transaction model
   */
  readonly fields: TransactionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Transaction.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TransactionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    largeTransfers<T extends Transaction$largeTransfersArgs<ExtArgs> = {}>(args?: Subset<T, Transaction$largeTransfersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LargeTransferPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    memos<T extends Transaction$memosArgs<ExtArgs> = {}>(args?: Subset<T, Transaction$memosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MemoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    failure<T extends Transaction$failureArgs<ExtArgs> = {}>(args?: Subset<T, Transaction$failureArgs<ExtArgs>>): Prisma__FailedTransactionClient<$Result.GetResult<Prisma.$FailedTransactionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Transaction model
   */
  interface TransactionFieldRefs {
    readonly id: FieldRef<"Transaction", 'BigInt'>
    readonly signature: FieldRef<"Transaction", 'String'>
    readonly slot: FieldRef<"Transaction", 'BigInt'>
    readonly blockTime: FieldRef<"Transaction", 'DateTime'>
    readonly feeLamports: FieldRef<"Transaction", 'BigInt'>
    readonly status: FieldRef<"Transaction", 'TxStatus'>
    readonly error: FieldRef<"Transaction", 'String'>
    readonly computeUnits: FieldRef<"Transaction", 'BigInt'>
    readonly numInstructions: FieldRef<"Transaction", 'Int'>
    readonly preBalances: FieldRef<"Transaction", 'Json'>
    readonly postBalances: FieldRef<"Transaction", 'Json'>
    readonly accountKeys: FieldRef<"Transaction", 'Json'>
    readonly programIds: FieldRef<"Transaction", 'Json'>
    readonly createdAt: FieldRef<"Transaction", 'DateTime'>
    readonly updatedAt: FieldRef<"Transaction", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Transaction findUnique
   */
  export type TransactionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * Filter, which Transaction to fetch.
     */
    where: TransactionWhereUniqueInput
  }

  /**
   * Transaction findUniqueOrThrow
   */
  export type TransactionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * Filter, which Transaction to fetch.
     */
    where: TransactionWhereUniqueInput
  }

  /**
   * Transaction findFirst
   */
  export type TransactionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * Filter, which Transaction to fetch.
     */
    where?: TransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Transactions to fetch.
     */
    orderBy?: TransactionOrderByWithRelationInput | TransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Transactions.
     */
    cursor?: TransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Transactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Transactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Transactions.
     */
    distinct?: TransactionScalarFieldEnum | TransactionScalarFieldEnum[]
  }

  /**
   * Transaction findFirstOrThrow
   */
  export type TransactionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * Filter, which Transaction to fetch.
     */
    where?: TransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Transactions to fetch.
     */
    orderBy?: TransactionOrderByWithRelationInput | TransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Transactions.
     */
    cursor?: TransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Transactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Transactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Transactions.
     */
    distinct?: TransactionScalarFieldEnum | TransactionScalarFieldEnum[]
  }

  /**
   * Transaction findMany
   */
  export type TransactionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * Filter, which Transactions to fetch.
     */
    where?: TransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Transactions to fetch.
     */
    orderBy?: TransactionOrderByWithRelationInput | TransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Transactions.
     */
    cursor?: TransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Transactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Transactions.
     */
    skip?: number
    distinct?: TransactionScalarFieldEnum | TransactionScalarFieldEnum[]
  }

  /**
   * Transaction create
   */
  export type TransactionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * The data needed to create a Transaction.
     */
    data: XOR<TransactionCreateInput, TransactionUncheckedCreateInput>
  }

  /**
   * Transaction createMany
   */
  export type TransactionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Transactions.
     */
    data: TransactionCreateManyInput | TransactionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Transaction createManyAndReturn
   */
  export type TransactionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * The data used to create many Transactions.
     */
    data: TransactionCreateManyInput | TransactionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Transaction update
   */
  export type TransactionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * The data needed to update a Transaction.
     */
    data: XOR<TransactionUpdateInput, TransactionUncheckedUpdateInput>
    /**
     * Choose, which Transaction to update.
     */
    where: TransactionWhereUniqueInput
  }

  /**
   * Transaction updateMany
   */
  export type TransactionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Transactions.
     */
    data: XOR<TransactionUpdateManyMutationInput, TransactionUncheckedUpdateManyInput>
    /**
     * Filter which Transactions to update
     */
    where?: TransactionWhereInput
    /**
     * Limit how many Transactions to update.
     */
    limit?: number
  }

  /**
   * Transaction updateManyAndReturn
   */
  export type TransactionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * The data used to update Transactions.
     */
    data: XOR<TransactionUpdateManyMutationInput, TransactionUncheckedUpdateManyInput>
    /**
     * Filter which Transactions to update
     */
    where?: TransactionWhereInput
    /**
     * Limit how many Transactions to update.
     */
    limit?: number
  }

  /**
   * Transaction upsert
   */
  export type TransactionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * The filter to search for the Transaction to update in case it exists.
     */
    where: TransactionWhereUniqueInput
    /**
     * In case the Transaction found by the `where` argument doesn't exist, create a new Transaction with this data.
     */
    create: XOR<TransactionCreateInput, TransactionUncheckedCreateInput>
    /**
     * In case the Transaction was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TransactionUpdateInput, TransactionUncheckedUpdateInput>
  }

  /**
   * Transaction delete
   */
  export type TransactionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * Filter which Transaction to delete.
     */
    where: TransactionWhereUniqueInput
  }

  /**
   * Transaction deleteMany
   */
  export type TransactionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Transactions to delete
     */
    where?: TransactionWhereInput
    /**
     * Limit how many Transactions to delete.
     */
    limit?: number
  }

  /**
   * Transaction.largeTransfers
   */
  export type Transaction$largeTransfersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LargeTransfer
     */
    select?: LargeTransferSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LargeTransfer
     */
    omit?: LargeTransferOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LargeTransferInclude<ExtArgs> | null
    where?: LargeTransferWhereInput
    orderBy?: LargeTransferOrderByWithRelationInput | LargeTransferOrderByWithRelationInput[]
    cursor?: LargeTransferWhereUniqueInput
    take?: number
    skip?: number
    distinct?: LargeTransferScalarFieldEnum | LargeTransferScalarFieldEnum[]
  }

  /**
   * Transaction.memos
   */
  export type Transaction$memosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memo
     */
    select?: MemoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Memo
     */
    omit?: MemoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemoInclude<ExtArgs> | null
    where?: MemoWhereInput
    orderBy?: MemoOrderByWithRelationInput | MemoOrderByWithRelationInput[]
    cursor?: MemoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MemoScalarFieldEnum | MemoScalarFieldEnum[]
  }

  /**
   * Transaction.failure
   */
  export type Transaction$failureArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FailedTransaction
     */
    select?: FailedTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FailedTransaction
     */
    omit?: FailedTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FailedTransactionInclude<ExtArgs> | null
    where?: FailedTransactionWhereInput
  }

  /**
   * Transaction without action
   */
  export type TransactionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
  }


  /**
   * Model LargeTransfer
   */

  export type AggregateLargeTransfer = {
    _count: LargeTransferCountAggregateOutputType | null
    _avg: LargeTransferAvgAggregateOutputType | null
    _sum: LargeTransferSumAggregateOutputType | null
    _min: LargeTransferMinAggregateOutputType | null
    _max: LargeTransferMaxAggregateOutputType | null
  }

  export type LargeTransferAvgAggregateOutputType = {
    id: number | null
    transactionId: number | null
    amountLamports: number | null
  }

  export type LargeTransferSumAggregateOutputType = {
    id: bigint | null
    transactionId: bigint | null
    amountLamports: bigint | null
  }

  export type LargeTransferMinAggregateOutputType = {
    id: bigint | null
    transactionId: bigint | null
    signature: string | null
    fromAccount: string | null
    toAccount: string | null
    amountLamports: bigint | null
    createdAt: Date | null
  }

  export type LargeTransferMaxAggregateOutputType = {
    id: bigint | null
    transactionId: bigint | null
    signature: string | null
    fromAccount: string | null
    toAccount: string | null
    amountLamports: bigint | null
    createdAt: Date | null
  }

  export type LargeTransferCountAggregateOutputType = {
    id: number
    transactionId: number
    signature: number
    fromAccount: number
    toAccount: number
    amountLamports: number
    createdAt: number
    _all: number
  }


  export type LargeTransferAvgAggregateInputType = {
    id?: true
    transactionId?: true
    amountLamports?: true
  }

  export type LargeTransferSumAggregateInputType = {
    id?: true
    transactionId?: true
    amountLamports?: true
  }

  export type LargeTransferMinAggregateInputType = {
    id?: true
    transactionId?: true
    signature?: true
    fromAccount?: true
    toAccount?: true
    amountLamports?: true
    createdAt?: true
  }

  export type LargeTransferMaxAggregateInputType = {
    id?: true
    transactionId?: true
    signature?: true
    fromAccount?: true
    toAccount?: true
    amountLamports?: true
    createdAt?: true
  }

  export type LargeTransferCountAggregateInputType = {
    id?: true
    transactionId?: true
    signature?: true
    fromAccount?: true
    toAccount?: true
    amountLamports?: true
    createdAt?: true
    _all?: true
  }

  export type LargeTransferAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LargeTransfer to aggregate.
     */
    where?: LargeTransferWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LargeTransfers to fetch.
     */
    orderBy?: LargeTransferOrderByWithRelationInput | LargeTransferOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LargeTransferWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LargeTransfers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LargeTransfers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned LargeTransfers
    **/
    _count?: true | LargeTransferCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: LargeTransferAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: LargeTransferSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LargeTransferMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LargeTransferMaxAggregateInputType
  }

  export type GetLargeTransferAggregateType<T extends LargeTransferAggregateArgs> = {
        [P in keyof T & keyof AggregateLargeTransfer]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLargeTransfer[P]>
      : GetScalarType<T[P], AggregateLargeTransfer[P]>
  }




  export type LargeTransferGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LargeTransferWhereInput
    orderBy?: LargeTransferOrderByWithAggregationInput | LargeTransferOrderByWithAggregationInput[]
    by: LargeTransferScalarFieldEnum[] | LargeTransferScalarFieldEnum
    having?: LargeTransferScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LargeTransferCountAggregateInputType | true
    _avg?: LargeTransferAvgAggregateInputType
    _sum?: LargeTransferSumAggregateInputType
    _min?: LargeTransferMinAggregateInputType
    _max?: LargeTransferMaxAggregateInputType
  }

  export type LargeTransferGroupByOutputType = {
    id: bigint
    transactionId: bigint
    signature: string
    fromAccount: string
    toAccount: string
    amountLamports: bigint
    createdAt: Date
    _count: LargeTransferCountAggregateOutputType | null
    _avg: LargeTransferAvgAggregateOutputType | null
    _sum: LargeTransferSumAggregateOutputType | null
    _min: LargeTransferMinAggregateOutputType | null
    _max: LargeTransferMaxAggregateOutputType | null
  }

  type GetLargeTransferGroupByPayload<T extends LargeTransferGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LargeTransferGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LargeTransferGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LargeTransferGroupByOutputType[P]>
            : GetScalarType<T[P], LargeTransferGroupByOutputType[P]>
        }
      >
    >


  export type LargeTransferSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    transactionId?: boolean
    signature?: boolean
    fromAccount?: boolean
    toAccount?: boolean
    amountLamports?: boolean
    createdAt?: boolean
    transaction?: boolean | TransactionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["largeTransfer"]>

  export type LargeTransferSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    transactionId?: boolean
    signature?: boolean
    fromAccount?: boolean
    toAccount?: boolean
    amountLamports?: boolean
    createdAt?: boolean
    transaction?: boolean | TransactionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["largeTransfer"]>

  export type LargeTransferSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    transactionId?: boolean
    signature?: boolean
    fromAccount?: boolean
    toAccount?: boolean
    amountLamports?: boolean
    createdAt?: boolean
    transaction?: boolean | TransactionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["largeTransfer"]>

  export type LargeTransferSelectScalar = {
    id?: boolean
    transactionId?: boolean
    signature?: boolean
    fromAccount?: boolean
    toAccount?: boolean
    amountLamports?: boolean
    createdAt?: boolean
  }

  export type LargeTransferOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "transactionId" | "signature" | "fromAccount" | "toAccount" | "amountLamports" | "createdAt", ExtArgs["result"]["largeTransfer"]>
  export type LargeTransferInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transaction?: boolean | TransactionDefaultArgs<ExtArgs>
  }
  export type LargeTransferIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transaction?: boolean | TransactionDefaultArgs<ExtArgs>
  }
  export type LargeTransferIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transaction?: boolean | TransactionDefaultArgs<ExtArgs>
  }

  export type $LargeTransferPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "LargeTransfer"
    objects: {
      transaction: Prisma.$TransactionPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: bigint
      transactionId: bigint
      signature: string
      fromAccount: string
      toAccount: string
      amountLamports: bigint
      createdAt: Date
    }, ExtArgs["result"]["largeTransfer"]>
    composites: {}
  }

  type LargeTransferGetPayload<S extends boolean | null | undefined | LargeTransferDefaultArgs> = $Result.GetResult<Prisma.$LargeTransferPayload, S>

  type LargeTransferCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<LargeTransferFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: LargeTransferCountAggregateInputType | true
    }

  export interface LargeTransferDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['LargeTransfer'], meta: { name: 'LargeTransfer' } }
    /**
     * Find zero or one LargeTransfer that matches the filter.
     * @param {LargeTransferFindUniqueArgs} args - Arguments to find a LargeTransfer
     * @example
     * // Get one LargeTransfer
     * const largeTransfer = await prisma.largeTransfer.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LargeTransferFindUniqueArgs>(args: SelectSubset<T, LargeTransferFindUniqueArgs<ExtArgs>>): Prisma__LargeTransferClient<$Result.GetResult<Prisma.$LargeTransferPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one LargeTransfer that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {LargeTransferFindUniqueOrThrowArgs} args - Arguments to find a LargeTransfer
     * @example
     * // Get one LargeTransfer
     * const largeTransfer = await prisma.largeTransfer.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LargeTransferFindUniqueOrThrowArgs>(args: SelectSubset<T, LargeTransferFindUniqueOrThrowArgs<ExtArgs>>): Prisma__LargeTransferClient<$Result.GetResult<Prisma.$LargeTransferPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LargeTransfer that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LargeTransferFindFirstArgs} args - Arguments to find a LargeTransfer
     * @example
     * // Get one LargeTransfer
     * const largeTransfer = await prisma.largeTransfer.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LargeTransferFindFirstArgs>(args?: SelectSubset<T, LargeTransferFindFirstArgs<ExtArgs>>): Prisma__LargeTransferClient<$Result.GetResult<Prisma.$LargeTransferPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LargeTransfer that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LargeTransferFindFirstOrThrowArgs} args - Arguments to find a LargeTransfer
     * @example
     * // Get one LargeTransfer
     * const largeTransfer = await prisma.largeTransfer.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LargeTransferFindFirstOrThrowArgs>(args?: SelectSubset<T, LargeTransferFindFirstOrThrowArgs<ExtArgs>>): Prisma__LargeTransferClient<$Result.GetResult<Prisma.$LargeTransferPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more LargeTransfers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LargeTransferFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all LargeTransfers
     * const largeTransfers = await prisma.largeTransfer.findMany()
     * 
     * // Get first 10 LargeTransfers
     * const largeTransfers = await prisma.largeTransfer.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const largeTransferWithIdOnly = await prisma.largeTransfer.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends LargeTransferFindManyArgs>(args?: SelectSubset<T, LargeTransferFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LargeTransferPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a LargeTransfer.
     * @param {LargeTransferCreateArgs} args - Arguments to create a LargeTransfer.
     * @example
     * // Create one LargeTransfer
     * const LargeTransfer = await prisma.largeTransfer.create({
     *   data: {
     *     // ... data to create a LargeTransfer
     *   }
     * })
     * 
     */
    create<T extends LargeTransferCreateArgs>(args: SelectSubset<T, LargeTransferCreateArgs<ExtArgs>>): Prisma__LargeTransferClient<$Result.GetResult<Prisma.$LargeTransferPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many LargeTransfers.
     * @param {LargeTransferCreateManyArgs} args - Arguments to create many LargeTransfers.
     * @example
     * // Create many LargeTransfers
     * const largeTransfer = await prisma.largeTransfer.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends LargeTransferCreateManyArgs>(args?: SelectSubset<T, LargeTransferCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many LargeTransfers and returns the data saved in the database.
     * @param {LargeTransferCreateManyAndReturnArgs} args - Arguments to create many LargeTransfers.
     * @example
     * // Create many LargeTransfers
     * const largeTransfer = await prisma.largeTransfer.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many LargeTransfers and only return the `id`
     * const largeTransferWithIdOnly = await prisma.largeTransfer.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends LargeTransferCreateManyAndReturnArgs>(args?: SelectSubset<T, LargeTransferCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LargeTransferPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a LargeTransfer.
     * @param {LargeTransferDeleteArgs} args - Arguments to delete one LargeTransfer.
     * @example
     * // Delete one LargeTransfer
     * const LargeTransfer = await prisma.largeTransfer.delete({
     *   where: {
     *     // ... filter to delete one LargeTransfer
     *   }
     * })
     * 
     */
    delete<T extends LargeTransferDeleteArgs>(args: SelectSubset<T, LargeTransferDeleteArgs<ExtArgs>>): Prisma__LargeTransferClient<$Result.GetResult<Prisma.$LargeTransferPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one LargeTransfer.
     * @param {LargeTransferUpdateArgs} args - Arguments to update one LargeTransfer.
     * @example
     * // Update one LargeTransfer
     * const largeTransfer = await prisma.largeTransfer.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends LargeTransferUpdateArgs>(args: SelectSubset<T, LargeTransferUpdateArgs<ExtArgs>>): Prisma__LargeTransferClient<$Result.GetResult<Prisma.$LargeTransferPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more LargeTransfers.
     * @param {LargeTransferDeleteManyArgs} args - Arguments to filter LargeTransfers to delete.
     * @example
     * // Delete a few LargeTransfers
     * const { count } = await prisma.largeTransfer.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends LargeTransferDeleteManyArgs>(args?: SelectSubset<T, LargeTransferDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LargeTransfers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LargeTransferUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many LargeTransfers
     * const largeTransfer = await prisma.largeTransfer.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends LargeTransferUpdateManyArgs>(args: SelectSubset<T, LargeTransferUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LargeTransfers and returns the data updated in the database.
     * @param {LargeTransferUpdateManyAndReturnArgs} args - Arguments to update many LargeTransfers.
     * @example
     * // Update many LargeTransfers
     * const largeTransfer = await prisma.largeTransfer.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more LargeTransfers and only return the `id`
     * const largeTransferWithIdOnly = await prisma.largeTransfer.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends LargeTransferUpdateManyAndReturnArgs>(args: SelectSubset<T, LargeTransferUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LargeTransferPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one LargeTransfer.
     * @param {LargeTransferUpsertArgs} args - Arguments to update or create a LargeTransfer.
     * @example
     * // Update or create a LargeTransfer
     * const largeTransfer = await prisma.largeTransfer.upsert({
     *   create: {
     *     // ... data to create a LargeTransfer
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the LargeTransfer we want to update
     *   }
     * })
     */
    upsert<T extends LargeTransferUpsertArgs>(args: SelectSubset<T, LargeTransferUpsertArgs<ExtArgs>>): Prisma__LargeTransferClient<$Result.GetResult<Prisma.$LargeTransferPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of LargeTransfers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LargeTransferCountArgs} args - Arguments to filter LargeTransfers to count.
     * @example
     * // Count the number of LargeTransfers
     * const count = await prisma.largeTransfer.count({
     *   where: {
     *     // ... the filter for the LargeTransfers we want to count
     *   }
     * })
    **/
    count<T extends LargeTransferCountArgs>(
      args?: Subset<T, LargeTransferCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LargeTransferCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a LargeTransfer.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LargeTransferAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends LargeTransferAggregateArgs>(args: Subset<T, LargeTransferAggregateArgs>): Prisma.PrismaPromise<GetLargeTransferAggregateType<T>>

    /**
     * Group by LargeTransfer.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LargeTransferGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends LargeTransferGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LargeTransferGroupByArgs['orderBy'] }
        : { orderBy?: LargeTransferGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, LargeTransferGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLargeTransferGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the LargeTransfer model
   */
  readonly fields: LargeTransferFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for LargeTransfer.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LargeTransferClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    transaction<T extends TransactionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TransactionDefaultArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the LargeTransfer model
   */
  interface LargeTransferFieldRefs {
    readonly id: FieldRef<"LargeTransfer", 'BigInt'>
    readonly transactionId: FieldRef<"LargeTransfer", 'BigInt'>
    readonly signature: FieldRef<"LargeTransfer", 'String'>
    readonly fromAccount: FieldRef<"LargeTransfer", 'String'>
    readonly toAccount: FieldRef<"LargeTransfer", 'String'>
    readonly amountLamports: FieldRef<"LargeTransfer", 'BigInt'>
    readonly createdAt: FieldRef<"LargeTransfer", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * LargeTransfer findUnique
   */
  export type LargeTransferFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LargeTransfer
     */
    select?: LargeTransferSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LargeTransfer
     */
    omit?: LargeTransferOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LargeTransferInclude<ExtArgs> | null
    /**
     * Filter, which LargeTransfer to fetch.
     */
    where: LargeTransferWhereUniqueInput
  }

  /**
   * LargeTransfer findUniqueOrThrow
   */
  export type LargeTransferFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LargeTransfer
     */
    select?: LargeTransferSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LargeTransfer
     */
    omit?: LargeTransferOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LargeTransferInclude<ExtArgs> | null
    /**
     * Filter, which LargeTransfer to fetch.
     */
    where: LargeTransferWhereUniqueInput
  }

  /**
   * LargeTransfer findFirst
   */
  export type LargeTransferFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LargeTransfer
     */
    select?: LargeTransferSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LargeTransfer
     */
    omit?: LargeTransferOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LargeTransferInclude<ExtArgs> | null
    /**
     * Filter, which LargeTransfer to fetch.
     */
    where?: LargeTransferWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LargeTransfers to fetch.
     */
    orderBy?: LargeTransferOrderByWithRelationInput | LargeTransferOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LargeTransfers.
     */
    cursor?: LargeTransferWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LargeTransfers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LargeTransfers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LargeTransfers.
     */
    distinct?: LargeTransferScalarFieldEnum | LargeTransferScalarFieldEnum[]
  }

  /**
   * LargeTransfer findFirstOrThrow
   */
  export type LargeTransferFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LargeTransfer
     */
    select?: LargeTransferSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LargeTransfer
     */
    omit?: LargeTransferOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LargeTransferInclude<ExtArgs> | null
    /**
     * Filter, which LargeTransfer to fetch.
     */
    where?: LargeTransferWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LargeTransfers to fetch.
     */
    orderBy?: LargeTransferOrderByWithRelationInput | LargeTransferOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LargeTransfers.
     */
    cursor?: LargeTransferWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LargeTransfers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LargeTransfers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LargeTransfers.
     */
    distinct?: LargeTransferScalarFieldEnum | LargeTransferScalarFieldEnum[]
  }

  /**
   * LargeTransfer findMany
   */
  export type LargeTransferFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LargeTransfer
     */
    select?: LargeTransferSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LargeTransfer
     */
    omit?: LargeTransferOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LargeTransferInclude<ExtArgs> | null
    /**
     * Filter, which LargeTransfers to fetch.
     */
    where?: LargeTransferWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LargeTransfers to fetch.
     */
    orderBy?: LargeTransferOrderByWithRelationInput | LargeTransferOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing LargeTransfers.
     */
    cursor?: LargeTransferWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LargeTransfers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LargeTransfers.
     */
    skip?: number
    distinct?: LargeTransferScalarFieldEnum | LargeTransferScalarFieldEnum[]
  }

  /**
   * LargeTransfer create
   */
  export type LargeTransferCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LargeTransfer
     */
    select?: LargeTransferSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LargeTransfer
     */
    omit?: LargeTransferOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LargeTransferInclude<ExtArgs> | null
    /**
     * The data needed to create a LargeTransfer.
     */
    data: XOR<LargeTransferCreateInput, LargeTransferUncheckedCreateInput>
  }

  /**
   * LargeTransfer createMany
   */
  export type LargeTransferCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many LargeTransfers.
     */
    data: LargeTransferCreateManyInput | LargeTransferCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * LargeTransfer createManyAndReturn
   */
  export type LargeTransferCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LargeTransfer
     */
    select?: LargeTransferSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LargeTransfer
     */
    omit?: LargeTransferOmit<ExtArgs> | null
    /**
     * The data used to create many LargeTransfers.
     */
    data: LargeTransferCreateManyInput | LargeTransferCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LargeTransferIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * LargeTransfer update
   */
  export type LargeTransferUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LargeTransfer
     */
    select?: LargeTransferSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LargeTransfer
     */
    omit?: LargeTransferOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LargeTransferInclude<ExtArgs> | null
    /**
     * The data needed to update a LargeTransfer.
     */
    data: XOR<LargeTransferUpdateInput, LargeTransferUncheckedUpdateInput>
    /**
     * Choose, which LargeTransfer to update.
     */
    where: LargeTransferWhereUniqueInput
  }

  /**
   * LargeTransfer updateMany
   */
  export type LargeTransferUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update LargeTransfers.
     */
    data: XOR<LargeTransferUpdateManyMutationInput, LargeTransferUncheckedUpdateManyInput>
    /**
     * Filter which LargeTransfers to update
     */
    where?: LargeTransferWhereInput
    /**
     * Limit how many LargeTransfers to update.
     */
    limit?: number
  }

  /**
   * LargeTransfer updateManyAndReturn
   */
  export type LargeTransferUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LargeTransfer
     */
    select?: LargeTransferSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LargeTransfer
     */
    omit?: LargeTransferOmit<ExtArgs> | null
    /**
     * The data used to update LargeTransfers.
     */
    data: XOR<LargeTransferUpdateManyMutationInput, LargeTransferUncheckedUpdateManyInput>
    /**
     * Filter which LargeTransfers to update
     */
    where?: LargeTransferWhereInput
    /**
     * Limit how many LargeTransfers to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LargeTransferIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * LargeTransfer upsert
   */
  export type LargeTransferUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LargeTransfer
     */
    select?: LargeTransferSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LargeTransfer
     */
    omit?: LargeTransferOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LargeTransferInclude<ExtArgs> | null
    /**
     * The filter to search for the LargeTransfer to update in case it exists.
     */
    where: LargeTransferWhereUniqueInput
    /**
     * In case the LargeTransfer found by the `where` argument doesn't exist, create a new LargeTransfer with this data.
     */
    create: XOR<LargeTransferCreateInput, LargeTransferUncheckedCreateInput>
    /**
     * In case the LargeTransfer was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LargeTransferUpdateInput, LargeTransferUncheckedUpdateInput>
  }

  /**
   * LargeTransfer delete
   */
  export type LargeTransferDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LargeTransfer
     */
    select?: LargeTransferSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LargeTransfer
     */
    omit?: LargeTransferOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LargeTransferInclude<ExtArgs> | null
    /**
     * Filter which LargeTransfer to delete.
     */
    where: LargeTransferWhereUniqueInput
  }

  /**
   * LargeTransfer deleteMany
   */
  export type LargeTransferDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LargeTransfers to delete
     */
    where?: LargeTransferWhereInput
    /**
     * Limit how many LargeTransfers to delete.
     */
    limit?: number
  }

  /**
   * LargeTransfer without action
   */
  export type LargeTransferDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LargeTransfer
     */
    select?: LargeTransferSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LargeTransfer
     */
    omit?: LargeTransferOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LargeTransferInclude<ExtArgs> | null
  }


  /**
   * Model Memo
   */

  export type AggregateMemo = {
    _count: MemoCountAggregateOutputType | null
    _avg: MemoAvgAggregateOutputType | null
    _sum: MemoSumAggregateOutputType | null
    _min: MemoMinAggregateOutputType | null
    _max: MemoMaxAggregateOutputType | null
  }

  export type MemoAvgAggregateOutputType = {
    id: number | null
    transactionId: number | null
  }

  export type MemoSumAggregateOutputType = {
    id: bigint | null
    transactionId: bigint | null
  }

  export type MemoMinAggregateOutputType = {
    id: bigint | null
    transactionId: bigint | null
    signature: string | null
    memo: string | null
    programId: string | null
    createdAt: Date | null
  }

  export type MemoMaxAggregateOutputType = {
    id: bigint | null
    transactionId: bigint | null
    signature: string | null
    memo: string | null
    programId: string | null
    createdAt: Date | null
  }

  export type MemoCountAggregateOutputType = {
    id: number
    transactionId: number
    signature: number
    memo: number
    programId: number
    createdAt: number
    _all: number
  }


  export type MemoAvgAggregateInputType = {
    id?: true
    transactionId?: true
  }

  export type MemoSumAggregateInputType = {
    id?: true
    transactionId?: true
  }

  export type MemoMinAggregateInputType = {
    id?: true
    transactionId?: true
    signature?: true
    memo?: true
    programId?: true
    createdAt?: true
  }

  export type MemoMaxAggregateInputType = {
    id?: true
    transactionId?: true
    signature?: true
    memo?: true
    programId?: true
    createdAt?: true
  }

  export type MemoCountAggregateInputType = {
    id?: true
    transactionId?: true
    signature?: true
    memo?: true
    programId?: true
    createdAt?: true
    _all?: true
  }

  export type MemoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Memo to aggregate.
     */
    where?: MemoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Memos to fetch.
     */
    orderBy?: MemoOrderByWithRelationInput | MemoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MemoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Memos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Memos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Memos
    **/
    _count?: true | MemoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MemoAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MemoSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MemoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MemoMaxAggregateInputType
  }

  export type GetMemoAggregateType<T extends MemoAggregateArgs> = {
        [P in keyof T & keyof AggregateMemo]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMemo[P]>
      : GetScalarType<T[P], AggregateMemo[P]>
  }




  export type MemoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MemoWhereInput
    orderBy?: MemoOrderByWithAggregationInput | MemoOrderByWithAggregationInput[]
    by: MemoScalarFieldEnum[] | MemoScalarFieldEnum
    having?: MemoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MemoCountAggregateInputType | true
    _avg?: MemoAvgAggregateInputType
    _sum?: MemoSumAggregateInputType
    _min?: MemoMinAggregateInputType
    _max?: MemoMaxAggregateInputType
  }

  export type MemoGroupByOutputType = {
    id: bigint
    transactionId: bigint
    signature: string
    memo: string
    programId: string
    createdAt: Date
    _count: MemoCountAggregateOutputType | null
    _avg: MemoAvgAggregateOutputType | null
    _sum: MemoSumAggregateOutputType | null
    _min: MemoMinAggregateOutputType | null
    _max: MemoMaxAggregateOutputType | null
  }

  type GetMemoGroupByPayload<T extends MemoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MemoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MemoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MemoGroupByOutputType[P]>
            : GetScalarType<T[P], MemoGroupByOutputType[P]>
        }
      >
    >


  export type MemoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    transactionId?: boolean
    signature?: boolean
    memo?: boolean
    programId?: boolean
    createdAt?: boolean
    transaction?: boolean | TransactionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["memo"]>

  export type MemoSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    transactionId?: boolean
    signature?: boolean
    memo?: boolean
    programId?: boolean
    createdAt?: boolean
    transaction?: boolean | TransactionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["memo"]>

  export type MemoSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    transactionId?: boolean
    signature?: boolean
    memo?: boolean
    programId?: boolean
    createdAt?: boolean
    transaction?: boolean | TransactionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["memo"]>

  export type MemoSelectScalar = {
    id?: boolean
    transactionId?: boolean
    signature?: boolean
    memo?: boolean
    programId?: boolean
    createdAt?: boolean
  }

  export type MemoOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "transactionId" | "signature" | "memo" | "programId" | "createdAt", ExtArgs["result"]["memo"]>
  export type MemoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transaction?: boolean | TransactionDefaultArgs<ExtArgs>
  }
  export type MemoIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transaction?: boolean | TransactionDefaultArgs<ExtArgs>
  }
  export type MemoIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transaction?: boolean | TransactionDefaultArgs<ExtArgs>
  }

  export type $MemoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Memo"
    objects: {
      transaction: Prisma.$TransactionPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: bigint
      transactionId: bigint
      signature: string
      memo: string
      programId: string
      createdAt: Date
    }, ExtArgs["result"]["memo"]>
    composites: {}
  }

  type MemoGetPayload<S extends boolean | null | undefined | MemoDefaultArgs> = $Result.GetResult<Prisma.$MemoPayload, S>

  type MemoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MemoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MemoCountAggregateInputType | true
    }

  export interface MemoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Memo'], meta: { name: 'Memo' } }
    /**
     * Find zero or one Memo that matches the filter.
     * @param {MemoFindUniqueArgs} args - Arguments to find a Memo
     * @example
     * // Get one Memo
     * const memo = await prisma.memo.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MemoFindUniqueArgs>(args: SelectSubset<T, MemoFindUniqueArgs<ExtArgs>>): Prisma__MemoClient<$Result.GetResult<Prisma.$MemoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Memo that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MemoFindUniqueOrThrowArgs} args - Arguments to find a Memo
     * @example
     * // Get one Memo
     * const memo = await prisma.memo.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MemoFindUniqueOrThrowArgs>(args: SelectSubset<T, MemoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MemoClient<$Result.GetResult<Prisma.$MemoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Memo that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MemoFindFirstArgs} args - Arguments to find a Memo
     * @example
     * // Get one Memo
     * const memo = await prisma.memo.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MemoFindFirstArgs>(args?: SelectSubset<T, MemoFindFirstArgs<ExtArgs>>): Prisma__MemoClient<$Result.GetResult<Prisma.$MemoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Memo that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MemoFindFirstOrThrowArgs} args - Arguments to find a Memo
     * @example
     * // Get one Memo
     * const memo = await prisma.memo.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MemoFindFirstOrThrowArgs>(args?: SelectSubset<T, MemoFindFirstOrThrowArgs<ExtArgs>>): Prisma__MemoClient<$Result.GetResult<Prisma.$MemoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Memos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MemoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Memos
     * const memos = await prisma.memo.findMany()
     * 
     * // Get first 10 Memos
     * const memos = await prisma.memo.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const memoWithIdOnly = await prisma.memo.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MemoFindManyArgs>(args?: SelectSubset<T, MemoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MemoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Memo.
     * @param {MemoCreateArgs} args - Arguments to create a Memo.
     * @example
     * // Create one Memo
     * const Memo = await prisma.memo.create({
     *   data: {
     *     // ... data to create a Memo
     *   }
     * })
     * 
     */
    create<T extends MemoCreateArgs>(args: SelectSubset<T, MemoCreateArgs<ExtArgs>>): Prisma__MemoClient<$Result.GetResult<Prisma.$MemoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Memos.
     * @param {MemoCreateManyArgs} args - Arguments to create many Memos.
     * @example
     * // Create many Memos
     * const memo = await prisma.memo.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MemoCreateManyArgs>(args?: SelectSubset<T, MemoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Memos and returns the data saved in the database.
     * @param {MemoCreateManyAndReturnArgs} args - Arguments to create many Memos.
     * @example
     * // Create many Memos
     * const memo = await prisma.memo.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Memos and only return the `id`
     * const memoWithIdOnly = await prisma.memo.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MemoCreateManyAndReturnArgs>(args?: SelectSubset<T, MemoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MemoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Memo.
     * @param {MemoDeleteArgs} args - Arguments to delete one Memo.
     * @example
     * // Delete one Memo
     * const Memo = await prisma.memo.delete({
     *   where: {
     *     // ... filter to delete one Memo
     *   }
     * })
     * 
     */
    delete<T extends MemoDeleteArgs>(args: SelectSubset<T, MemoDeleteArgs<ExtArgs>>): Prisma__MemoClient<$Result.GetResult<Prisma.$MemoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Memo.
     * @param {MemoUpdateArgs} args - Arguments to update one Memo.
     * @example
     * // Update one Memo
     * const memo = await prisma.memo.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MemoUpdateArgs>(args: SelectSubset<T, MemoUpdateArgs<ExtArgs>>): Prisma__MemoClient<$Result.GetResult<Prisma.$MemoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Memos.
     * @param {MemoDeleteManyArgs} args - Arguments to filter Memos to delete.
     * @example
     * // Delete a few Memos
     * const { count } = await prisma.memo.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MemoDeleteManyArgs>(args?: SelectSubset<T, MemoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Memos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MemoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Memos
     * const memo = await prisma.memo.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MemoUpdateManyArgs>(args: SelectSubset<T, MemoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Memos and returns the data updated in the database.
     * @param {MemoUpdateManyAndReturnArgs} args - Arguments to update many Memos.
     * @example
     * // Update many Memos
     * const memo = await prisma.memo.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Memos and only return the `id`
     * const memoWithIdOnly = await prisma.memo.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends MemoUpdateManyAndReturnArgs>(args: SelectSubset<T, MemoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MemoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Memo.
     * @param {MemoUpsertArgs} args - Arguments to update or create a Memo.
     * @example
     * // Update or create a Memo
     * const memo = await prisma.memo.upsert({
     *   create: {
     *     // ... data to create a Memo
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Memo we want to update
     *   }
     * })
     */
    upsert<T extends MemoUpsertArgs>(args: SelectSubset<T, MemoUpsertArgs<ExtArgs>>): Prisma__MemoClient<$Result.GetResult<Prisma.$MemoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Memos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MemoCountArgs} args - Arguments to filter Memos to count.
     * @example
     * // Count the number of Memos
     * const count = await prisma.memo.count({
     *   where: {
     *     // ... the filter for the Memos we want to count
     *   }
     * })
    **/
    count<T extends MemoCountArgs>(
      args?: Subset<T, MemoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MemoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Memo.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MemoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MemoAggregateArgs>(args: Subset<T, MemoAggregateArgs>): Prisma.PrismaPromise<GetMemoAggregateType<T>>

    /**
     * Group by Memo.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MemoGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MemoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MemoGroupByArgs['orderBy'] }
        : { orderBy?: MemoGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MemoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMemoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Memo model
   */
  readonly fields: MemoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Memo.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MemoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    transaction<T extends TransactionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TransactionDefaultArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Memo model
   */
  interface MemoFieldRefs {
    readonly id: FieldRef<"Memo", 'BigInt'>
    readonly transactionId: FieldRef<"Memo", 'BigInt'>
    readonly signature: FieldRef<"Memo", 'String'>
    readonly memo: FieldRef<"Memo", 'String'>
    readonly programId: FieldRef<"Memo", 'String'>
    readonly createdAt: FieldRef<"Memo", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Memo findUnique
   */
  export type MemoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memo
     */
    select?: MemoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Memo
     */
    omit?: MemoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemoInclude<ExtArgs> | null
    /**
     * Filter, which Memo to fetch.
     */
    where: MemoWhereUniqueInput
  }

  /**
   * Memo findUniqueOrThrow
   */
  export type MemoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memo
     */
    select?: MemoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Memo
     */
    omit?: MemoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemoInclude<ExtArgs> | null
    /**
     * Filter, which Memo to fetch.
     */
    where: MemoWhereUniqueInput
  }

  /**
   * Memo findFirst
   */
  export type MemoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memo
     */
    select?: MemoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Memo
     */
    omit?: MemoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemoInclude<ExtArgs> | null
    /**
     * Filter, which Memo to fetch.
     */
    where?: MemoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Memos to fetch.
     */
    orderBy?: MemoOrderByWithRelationInput | MemoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Memos.
     */
    cursor?: MemoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Memos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Memos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Memos.
     */
    distinct?: MemoScalarFieldEnum | MemoScalarFieldEnum[]
  }

  /**
   * Memo findFirstOrThrow
   */
  export type MemoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memo
     */
    select?: MemoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Memo
     */
    omit?: MemoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemoInclude<ExtArgs> | null
    /**
     * Filter, which Memo to fetch.
     */
    where?: MemoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Memos to fetch.
     */
    orderBy?: MemoOrderByWithRelationInput | MemoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Memos.
     */
    cursor?: MemoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Memos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Memos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Memos.
     */
    distinct?: MemoScalarFieldEnum | MemoScalarFieldEnum[]
  }

  /**
   * Memo findMany
   */
  export type MemoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memo
     */
    select?: MemoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Memo
     */
    omit?: MemoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemoInclude<ExtArgs> | null
    /**
     * Filter, which Memos to fetch.
     */
    where?: MemoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Memos to fetch.
     */
    orderBy?: MemoOrderByWithRelationInput | MemoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Memos.
     */
    cursor?: MemoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Memos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Memos.
     */
    skip?: number
    distinct?: MemoScalarFieldEnum | MemoScalarFieldEnum[]
  }

  /**
   * Memo create
   */
  export type MemoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memo
     */
    select?: MemoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Memo
     */
    omit?: MemoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemoInclude<ExtArgs> | null
    /**
     * The data needed to create a Memo.
     */
    data: XOR<MemoCreateInput, MemoUncheckedCreateInput>
  }

  /**
   * Memo createMany
   */
  export type MemoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Memos.
     */
    data: MemoCreateManyInput | MemoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Memo createManyAndReturn
   */
  export type MemoCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memo
     */
    select?: MemoSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Memo
     */
    omit?: MemoOmit<ExtArgs> | null
    /**
     * The data used to create many Memos.
     */
    data: MemoCreateManyInput | MemoCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemoIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Memo update
   */
  export type MemoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memo
     */
    select?: MemoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Memo
     */
    omit?: MemoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemoInclude<ExtArgs> | null
    /**
     * The data needed to update a Memo.
     */
    data: XOR<MemoUpdateInput, MemoUncheckedUpdateInput>
    /**
     * Choose, which Memo to update.
     */
    where: MemoWhereUniqueInput
  }

  /**
   * Memo updateMany
   */
  export type MemoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Memos.
     */
    data: XOR<MemoUpdateManyMutationInput, MemoUncheckedUpdateManyInput>
    /**
     * Filter which Memos to update
     */
    where?: MemoWhereInput
    /**
     * Limit how many Memos to update.
     */
    limit?: number
  }

  /**
   * Memo updateManyAndReturn
   */
  export type MemoUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memo
     */
    select?: MemoSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Memo
     */
    omit?: MemoOmit<ExtArgs> | null
    /**
     * The data used to update Memos.
     */
    data: XOR<MemoUpdateManyMutationInput, MemoUncheckedUpdateManyInput>
    /**
     * Filter which Memos to update
     */
    where?: MemoWhereInput
    /**
     * Limit how many Memos to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemoIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Memo upsert
   */
  export type MemoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memo
     */
    select?: MemoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Memo
     */
    omit?: MemoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemoInclude<ExtArgs> | null
    /**
     * The filter to search for the Memo to update in case it exists.
     */
    where: MemoWhereUniqueInput
    /**
     * In case the Memo found by the `where` argument doesn't exist, create a new Memo with this data.
     */
    create: XOR<MemoCreateInput, MemoUncheckedCreateInput>
    /**
     * In case the Memo was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MemoUpdateInput, MemoUncheckedUpdateInput>
  }

  /**
   * Memo delete
   */
  export type MemoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memo
     */
    select?: MemoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Memo
     */
    omit?: MemoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemoInclude<ExtArgs> | null
    /**
     * Filter which Memo to delete.
     */
    where: MemoWhereUniqueInput
  }

  /**
   * Memo deleteMany
   */
  export type MemoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Memos to delete
     */
    where?: MemoWhereInput
    /**
     * Limit how many Memos to delete.
     */
    limit?: number
  }

  /**
   * Memo without action
   */
  export type MemoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memo
     */
    select?: MemoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Memo
     */
    omit?: MemoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemoInclude<ExtArgs> | null
  }


  /**
   * Model AccountSnapshot
   */

  export type AggregateAccountSnapshot = {
    _count: AccountSnapshotCountAggregateOutputType | null
    _avg: AccountSnapshotAvgAggregateOutputType | null
    _sum: AccountSnapshotSumAggregateOutputType | null
    _min: AccountSnapshotMinAggregateOutputType | null
    _max: AccountSnapshotMaxAggregateOutputType | null
  }

  export type AccountSnapshotAvgAggregateOutputType = {
    id: number | null
    lamports: number | null
    slotUpdated: number | null
  }

  export type AccountSnapshotSumAggregateOutputType = {
    id: bigint | null
    lamports: bigint | null
    slotUpdated: bigint | null
  }

  export type AccountSnapshotMinAggregateOutputType = {
    id: bigint | null
    pubkey: string | null
    owner: string | null
    lamports: bigint | null
    slotUpdated: bigint | null
    transactionSig: string | null
    createdAt: Date | null
  }

  export type AccountSnapshotMaxAggregateOutputType = {
    id: bigint | null
    pubkey: string | null
    owner: string | null
    lamports: bigint | null
    slotUpdated: bigint | null
    transactionSig: string | null
    createdAt: Date | null
  }

  export type AccountSnapshotCountAggregateOutputType = {
    id: number
    pubkey: number
    owner: number
    lamports: number
    slotUpdated: number
    transactionSig: number
    createdAt: number
    _all: number
  }


  export type AccountSnapshotAvgAggregateInputType = {
    id?: true
    lamports?: true
    slotUpdated?: true
  }

  export type AccountSnapshotSumAggregateInputType = {
    id?: true
    lamports?: true
    slotUpdated?: true
  }

  export type AccountSnapshotMinAggregateInputType = {
    id?: true
    pubkey?: true
    owner?: true
    lamports?: true
    slotUpdated?: true
    transactionSig?: true
    createdAt?: true
  }

  export type AccountSnapshotMaxAggregateInputType = {
    id?: true
    pubkey?: true
    owner?: true
    lamports?: true
    slotUpdated?: true
    transactionSig?: true
    createdAt?: true
  }

  export type AccountSnapshotCountAggregateInputType = {
    id?: true
    pubkey?: true
    owner?: true
    lamports?: true
    slotUpdated?: true
    transactionSig?: true
    createdAt?: true
    _all?: true
  }

  export type AccountSnapshotAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AccountSnapshot to aggregate.
     */
    where?: AccountSnapshotWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AccountSnapshots to fetch.
     */
    orderBy?: AccountSnapshotOrderByWithRelationInput | AccountSnapshotOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AccountSnapshotWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AccountSnapshots from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AccountSnapshots.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AccountSnapshots
    **/
    _count?: true | AccountSnapshotCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AccountSnapshotAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AccountSnapshotSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AccountSnapshotMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AccountSnapshotMaxAggregateInputType
  }

  export type GetAccountSnapshotAggregateType<T extends AccountSnapshotAggregateArgs> = {
        [P in keyof T & keyof AggregateAccountSnapshot]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAccountSnapshot[P]>
      : GetScalarType<T[P], AggregateAccountSnapshot[P]>
  }




  export type AccountSnapshotGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AccountSnapshotWhereInput
    orderBy?: AccountSnapshotOrderByWithAggregationInput | AccountSnapshotOrderByWithAggregationInput[]
    by: AccountSnapshotScalarFieldEnum[] | AccountSnapshotScalarFieldEnum
    having?: AccountSnapshotScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AccountSnapshotCountAggregateInputType | true
    _avg?: AccountSnapshotAvgAggregateInputType
    _sum?: AccountSnapshotSumAggregateInputType
    _min?: AccountSnapshotMinAggregateInputType
    _max?: AccountSnapshotMaxAggregateInputType
  }

  export type AccountSnapshotGroupByOutputType = {
    id: bigint
    pubkey: string
    owner: string | null
    lamports: bigint | null
    slotUpdated: bigint
    transactionSig: string | null
    createdAt: Date
    _count: AccountSnapshotCountAggregateOutputType | null
    _avg: AccountSnapshotAvgAggregateOutputType | null
    _sum: AccountSnapshotSumAggregateOutputType | null
    _min: AccountSnapshotMinAggregateOutputType | null
    _max: AccountSnapshotMaxAggregateOutputType | null
  }

  type GetAccountSnapshotGroupByPayload<T extends AccountSnapshotGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AccountSnapshotGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AccountSnapshotGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AccountSnapshotGroupByOutputType[P]>
            : GetScalarType<T[P], AccountSnapshotGroupByOutputType[P]>
        }
      >
    >


  export type AccountSnapshotSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    pubkey?: boolean
    owner?: boolean
    lamports?: boolean
    slotUpdated?: boolean
    transactionSig?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["accountSnapshot"]>

  export type AccountSnapshotSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    pubkey?: boolean
    owner?: boolean
    lamports?: boolean
    slotUpdated?: boolean
    transactionSig?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["accountSnapshot"]>

  export type AccountSnapshotSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    pubkey?: boolean
    owner?: boolean
    lamports?: boolean
    slotUpdated?: boolean
    transactionSig?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["accountSnapshot"]>

  export type AccountSnapshotSelectScalar = {
    id?: boolean
    pubkey?: boolean
    owner?: boolean
    lamports?: boolean
    slotUpdated?: boolean
    transactionSig?: boolean
    createdAt?: boolean
  }

  export type AccountSnapshotOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "pubkey" | "owner" | "lamports" | "slotUpdated" | "transactionSig" | "createdAt", ExtArgs["result"]["accountSnapshot"]>

  export type $AccountSnapshotPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AccountSnapshot"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: bigint
      pubkey: string
      owner: string | null
      lamports: bigint | null
      slotUpdated: bigint
      transactionSig: string | null
      createdAt: Date
    }, ExtArgs["result"]["accountSnapshot"]>
    composites: {}
  }

  type AccountSnapshotGetPayload<S extends boolean | null | undefined | AccountSnapshotDefaultArgs> = $Result.GetResult<Prisma.$AccountSnapshotPayload, S>

  type AccountSnapshotCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AccountSnapshotFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AccountSnapshotCountAggregateInputType | true
    }

  export interface AccountSnapshotDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AccountSnapshot'], meta: { name: 'AccountSnapshot' } }
    /**
     * Find zero or one AccountSnapshot that matches the filter.
     * @param {AccountSnapshotFindUniqueArgs} args - Arguments to find a AccountSnapshot
     * @example
     * // Get one AccountSnapshot
     * const accountSnapshot = await prisma.accountSnapshot.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AccountSnapshotFindUniqueArgs>(args: SelectSubset<T, AccountSnapshotFindUniqueArgs<ExtArgs>>): Prisma__AccountSnapshotClient<$Result.GetResult<Prisma.$AccountSnapshotPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AccountSnapshot that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AccountSnapshotFindUniqueOrThrowArgs} args - Arguments to find a AccountSnapshot
     * @example
     * // Get one AccountSnapshot
     * const accountSnapshot = await prisma.accountSnapshot.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AccountSnapshotFindUniqueOrThrowArgs>(args: SelectSubset<T, AccountSnapshotFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AccountSnapshotClient<$Result.GetResult<Prisma.$AccountSnapshotPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AccountSnapshot that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountSnapshotFindFirstArgs} args - Arguments to find a AccountSnapshot
     * @example
     * // Get one AccountSnapshot
     * const accountSnapshot = await prisma.accountSnapshot.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AccountSnapshotFindFirstArgs>(args?: SelectSubset<T, AccountSnapshotFindFirstArgs<ExtArgs>>): Prisma__AccountSnapshotClient<$Result.GetResult<Prisma.$AccountSnapshotPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AccountSnapshot that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountSnapshotFindFirstOrThrowArgs} args - Arguments to find a AccountSnapshot
     * @example
     * // Get one AccountSnapshot
     * const accountSnapshot = await prisma.accountSnapshot.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AccountSnapshotFindFirstOrThrowArgs>(args?: SelectSubset<T, AccountSnapshotFindFirstOrThrowArgs<ExtArgs>>): Prisma__AccountSnapshotClient<$Result.GetResult<Prisma.$AccountSnapshotPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AccountSnapshots that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountSnapshotFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AccountSnapshots
     * const accountSnapshots = await prisma.accountSnapshot.findMany()
     * 
     * // Get first 10 AccountSnapshots
     * const accountSnapshots = await prisma.accountSnapshot.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const accountSnapshotWithIdOnly = await prisma.accountSnapshot.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AccountSnapshotFindManyArgs>(args?: SelectSubset<T, AccountSnapshotFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AccountSnapshotPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AccountSnapshot.
     * @param {AccountSnapshotCreateArgs} args - Arguments to create a AccountSnapshot.
     * @example
     * // Create one AccountSnapshot
     * const AccountSnapshot = await prisma.accountSnapshot.create({
     *   data: {
     *     // ... data to create a AccountSnapshot
     *   }
     * })
     * 
     */
    create<T extends AccountSnapshotCreateArgs>(args: SelectSubset<T, AccountSnapshotCreateArgs<ExtArgs>>): Prisma__AccountSnapshotClient<$Result.GetResult<Prisma.$AccountSnapshotPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AccountSnapshots.
     * @param {AccountSnapshotCreateManyArgs} args - Arguments to create many AccountSnapshots.
     * @example
     * // Create many AccountSnapshots
     * const accountSnapshot = await prisma.accountSnapshot.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AccountSnapshotCreateManyArgs>(args?: SelectSubset<T, AccountSnapshotCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AccountSnapshots and returns the data saved in the database.
     * @param {AccountSnapshotCreateManyAndReturnArgs} args - Arguments to create many AccountSnapshots.
     * @example
     * // Create many AccountSnapshots
     * const accountSnapshot = await prisma.accountSnapshot.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AccountSnapshots and only return the `id`
     * const accountSnapshotWithIdOnly = await prisma.accountSnapshot.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AccountSnapshotCreateManyAndReturnArgs>(args?: SelectSubset<T, AccountSnapshotCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AccountSnapshotPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AccountSnapshot.
     * @param {AccountSnapshotDeleteArgs} args - Arguments to delete one AccountSnapshot.
     * @example
     * // Delete one AccountSnapshot
     * const AccountSnapshot = await prisma.accountSnapshot.delete({
     *   where: {
     *     // ... filter to delete one AccountSnapshot
     *   }
     * })
     * 
     */
    delete<T extends AccountSnapshotDeleteArgs>(args: SelectSubset<T, AccountSnapshotDeleteArgs<ExtArgs>>): Prisma__AccountSnapshotClient<$Result.GetResult<Prisma.$AccountSnapshotPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AccountSnapshot.
     * @param {AccountSnapshotUpdateArgs} args - Arguments to update one AccountSnapshot.
     * @example
     * // Update one AccountSnapshot
     * const accountSnapshot = await prisma.accountSnapshot.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AccountSnapshotUpdateArgs>(args: SelectSubset<T, AccountSnapshotUpdateArgs<ExtArgs>>): Prisma__AccountSnapshotClient<$Result.GetResult<Prisma.$AccountSnapshotPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AccountSnapshots.
     * @param {AccountSnapshotDeleteManyArgs} args - Arguments to filter AccountSnapshots to delete.
     * @example
     * // Delete a few AccountSnapshots
     * const { count } = await prisma.accountSnapshot.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AccountSnapshotDeleteManyArgs>(args?: SelectSubset<T, AccountSnapshotDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AccountSnapshots.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountSnapshotUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AccountSnapshots
     * const accountSnapshot = await prisma.accountSnapshot.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AccountSnapshotUpdateManyArgs>(args: SelectSubset<T, AccountSnapshotUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AccountSnapshots and returns the data updated in the database.
     * @param {AccountSnapshotUpdateManyAndReturnArgs} args - Arguments to update many AccountSnapshots.
     * @example
     * // Update many AccountSnapshots
     * const accountSnapshot = await prisma.accountSnapshot.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AccountSnapshots and only return the `id`
     * const accountSnapshotWithIdOnly = await prisma.accountSnapshot.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AccountSnapshotUpdateManyAndReturnArgs>(args: SelectSubset<T, AccountSnapshotUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AccountSnapshotPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AccountSnapshot.
     * @param {AccountSnapshotUpsertArgs} args - Arguments to update or create a AccountSnapshot.
     * @example
     * // Update or create a AccountSnapshot
     * const accountSnapshot = await prisma.accountSnapshot.upsert({
     *   create: {
     *     // ... data to create a AccountSnapshot
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AccountSnapshot we want to update
     *   }
     * })
     */
    upsert<T extends AccountSnapshotUpsertArgs>(args: SelectSubset<T, AccountSnapshotUpsertArgs<ExtArgs>>): Prisma__AccountSnapshotClient<$Result.GetResult<Prisma.$AccountSnapshotPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AccountSnapshots.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountSnapshotCountArgs} args - Arguments to filter AccountSnapshots to count.
     * @example
     * // Count the number of AccountSnapshots
     * const count = await prisma.accountSnapshot.count({
     *   where: {
     *     // ... the filter for the AccountSnapshots we want to count
     *   }
     * })
    **/
    count<T extends AccountSnapshotCountArgs>(
      args?: Subset<T, AccountSnapshotCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AccountSnapshotCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AccountSnapshot.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountSnapshotAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AccountSnapshotAggregateArgs>(args: Subset<T, AccountSnapshotAggregateArgs>): Prisma.PrismaPromise<GetAccountSnapshotAggregateType<T>>

    /**
     * Group by AccountSnapshot.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountSnapshotGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AccountSnapshotGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AccountSnapshotGroupByArgs['orderBy'] }
        : { orderBy?: AccountSnapshotGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AccountSnapshotGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAccountSnapshotGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AccountSnapshot model
   */
  readonly fields: AccountSnapshotFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AccountSnapshot.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AccountSnapshotClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AccountSnapshot model
   */
  interface AccountSnapshotFieldRefs {
    readonly id: FieldRef<"AccountSnapshot", 'BigInt'>
    readonly pubkey: FieldRef<"AccountSnapshot", 'String'>
    readonly owner: FieldRef<"AccountSnapshot", 'String'>
    readonly lamports: FieldRef<"AccountSnapshot", 'BigInt'>
    readonly slotUpdated: FieldRef<"AccountSnapshot", 'BigInt'>
    readonly transactionSig: FieldRef<"AccountSnapshot", 'String'>
    readonly createdAt: FieldRef<"AccountSnapshot", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AccountSnapshot findUnique
   */
  export type AccountSnapshotFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AccountSnapshot
     */
    select?: AccountSnapshotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AccountSnapshot
     */
    omit?: AccountSnapshotOmit<ExtArgs> | null
    /**
     * Filter, which AccountSnapshot to fetch.
     */
    where: AccountSnapshotWhereUniqueInput
  }

  /**
   * AccountSnapshot findUniqueOrThrow
   */
  export type AccountSnapshotFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AccountSnapshot
     */
    select?: AccountSnapshotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AccountSnapshot
     */
    omit?: AccountSnapshotOmit<ExtArgs> | null
    /**
     * Filter, which AccountSnapshot to fetch.
     */
    where: AccountSnapshotWhereUniqueInput
  }

  /**
   * AccountSnapshot findFirst
   */
  export type AccountSnapshotFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AccountSnapshot
     */
    select?: AccountSnapshotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AccountSnapshot
     */
    omit?: AccountSnapshotOmit<ExtArgs> | null
    /**
     * Filter, which AccountSnapshot to fetch.
     */
    where?: AccountSnapshotWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AccountSnapshots to fetch.
     */
    orderBy?: AccountSnapshotOrderByWithRelationInput | AccountSnapshotOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AccountSnapshots.
     */
    cursor?: AccountSnapshotWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AccountSnapshots from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AccountSnapshots.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AccountSnapshots.
     */
    distinct?: AccountSnapshotScalarFieldEnum | AccountSnapshotScalarFieldEnum[]
  }

  /**
   * AccountSnapshot findFirstOrThrow
   */
  export type AccountSnapshotFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AccountSnapshot
     */
    select?: AccountSnapshotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AccountSnapshot
     */
    omit?: AccountSnapshotOmit<ExtArgs> | null
    /**
     * Filter, which AccountSnapshot to fetch.
     */
    where?: AccountSnapshotWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AccountSnapshots to fetch.
     */
    orderBy?: AccountSnapshotOrderByWithRelationInput | AccountSnapshotOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AccountSnapshots.
     */
    cursor?: AccountSnapshotWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AccountSnapshots from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AccountSnapshots.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AccountSnapshots.
     */
    distinct?: AccountSnapshotScalarFieldEnum | AccountSnapshotScalarFieldEnum[]
  }

  /**
   * AccountSnapshot findMany
   */
  export type AccountSnapshotFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AccountSnapshot
     */
    select?: AccountSnapshotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AccountSnapshot
     */
    omit?: AccountSnapshotOmit<ExtArgs> | null
    /**
     * Filter, which AccountSnapshots to fetch.
     */
    where?: AccountSnapshotWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AccountSnapshots to fetch.
     */
    orderBy?: AccountSnapshotOrderByWithRelationInput | AccountSnapshotOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AccountSnapshots.
     */
    cursor?: AccountSnapshotWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AccountSnapshots from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AccountSnapshots.
     */
    skip?: number
    distinct?: AccountSnapshotScalarFieldEnum | AccountSnapshotScalarFieldEnum[]
  }

  /**
   * AccountSnapshot create
   */
  export type AccountSnapshotCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AccountSnapshot
     */
    select?: AccountSnapshotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AccountSnapshot
     */
    omit?: AccountSnapshotOmit<ExtArgs> | null
    /**
     * The data needed to create a AccountSnapshot.
     */
    data: XOR<AccountSnapshotCreateInput, AccountSnapshotUncheckedCreateInput>
  }

  /**
   * AccountSnapshot createMany
   */
  export type AccountSnapshotCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AccountSnapshots.
     */
    data: AccountSnapshotCreateManyInput | AccountSnapshotCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AccountSnapshot createManyAndReturn
   */
  export type AccountSnapshotCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AccountSnapshot
     */
    select?: AccountSnapshotSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AccountSnapshot
     */
    omit?: AccountSnapshotOmit<ExtArgs> | null
    /**
     * The data used to create many AccountSnapshots.
     */
    data: AccountSnapshotCreateManyInput | AccountSnapshotCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AccountSnapshot update
   */
  export type AccountSnapshotUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AccountSnapshot
     */
    select?: AccountSnapshotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AccountSnapshot
     */
    omit?: AccountSnapshotOmit<ExtArgs> | null
    /**
     * The data needed to update a AccountSnapshot.
     */
    data: XOR<AccountSnapshotUpdateInput, AccountSnapshotUncheckedUpdateInput>
    /**
     * Choose, which AccountSnapshot to update.
     */
    where: AccountSnapshotWhereUniqueInput
  }

  /**
   * AccountSnapshot updateMany
   */
  export type AccountSnapshotUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AccountSnapshots.
     */
    data: XOR<AccountSnapshotUpdateManyMutationInput, AccountSnapshotUncheckedUpdateManyInput>
    /**
     * Filter which AccountSnapshots to update
     */
    where?: AccountSnapshotWhereInput
    /**
     * Limit how many AccountSnapshots to update.
     */
    limit?: number
  }

  /**
   * AccountSnapshot updateManyAndReturn
   */
  export type AccountSnapshotUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AccountSnapshot
     */
    select?: AccountSnapshotSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AccountSnapshot
     */
    omit?: AccountSnapshotOmit<ExtArgs> | null
    /**
     * The data used to update AccountSnapshots.
     */
    data: XOR<AccountSnapshotUpdateManyMutationInput, AccountSnapshotUncheckedUpdateManyInput>
    /**
     * Filter which AccountSnapshots to update
     */
    where?: AccountSnapshotWhereInput
    /**
     * Limit how many AccountSnapshots to update.
     */
    limit?: number
  }

  /**
   * AccountSnapshot upsert
   */
  export type AccountSnapshotUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AccountSnapshot
     */
    select?: AccountSnapshotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AccountSnapshot
     */
    omit?: AccountSnapshotOmit<ExtArgs> | null
    /**
     * The filter to search for the AccountSnapshot to update in case it exists.
     */
    where: AccountSnapshotWhereUniqueInput
    /**
     * In case the AccountSnapshot found by the `where` argument doesn't exist, create a new AccountSnapshot with this data.
     */
    create: XOR<AccountSnapshotCreateInput, AccountSnapshotUncheckedCreateInput>
    /**
     * In case the AccountSnapshot was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AccountSnapshotUpdateInput, AccountSnapshotUncheckedUpdateInput>
  }

  /**
   * AccountSnapshot delete
   */
  export type AccountSnapshotDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AccountSnapshot
     */
    select?: AccountSnapshotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AccountSnapshot
     */
    omit?: AccountSnapshotOmit<ExtArgs> | null
    /**
     * Filter which AccountSnapshot to delete.
     */
    where: AccountSnapshotWhereUniqueInput
  }

  /**
   * AccountSnapshot deleteMany
   */
  export type AccountSnapshotDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AccountSnapshots to delete
     */
    where?: AccountSnapshotWhereInput
    /**
     * Limit how many AccountSnapshots to delete.
     */
    limit?: number
  }

  /**
   * AccountSnapshot without action
   */
  export type AccountSnapshotDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AccountSnapshot
     */
    select?: AccountSnapshotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AccountSnapshot
     */
    omit?: AccountSnapshotOmit<ExtArgs> | null
  }


  /**
   * Model FailedTransaction
   */

  export type AggregateFailedTransaction = {
    _count: FailedTransactionCountAggregateOutputType | null
    _avg: FailedTransactionAvgAggregateOutputType | null
    _sum: FailedTransactionSumAggregateOutputType | null
    _min: FailedTransactionMinAggregateOutputType | null
    _max: FailedTransactionMaxAggregateOutputType | null
  }

  export type FailedTransactionAvgAggregateOutputType = {
    id: number | null
    transactionId: number | null
  }

  export type FailedTransactionSumAggregateOutputType = {
    id: bigint | null
    transactionId: bigint | null
  }

  export type FailedTransactionMinAggregateOutputType = {
    id: bigint | null
    transactionId: bigint | null
    signature: string | null
    error: string | null
    createdAt: Date | null
  }

  export type FailedTransactionMaxAggregateOutputType = {
    id: bigint | null
    transactionId: bigint | null
    signature: string | null
    error: string | null
    createdAt: Date | null
  }

  export type FailedTransactionCountAggregateOutputType = {
    id: number
    transactionId: number
    signature: number
    error: number
    logs: number
    createdAt: number
    _all: number
  }


  export type FailedTransactionAvgAggregateInputType = {
    id?: true
    transactionId?: true
  }

  export type FailedTransactionSumAggregateInputType = {
    id?: true
    transactionId?: true
  }

  export type FailedTransactionMinAggregateInputType = {
    id?: true
    transactionId?: true
    signature?: true
    error?: true
    createdAt?: true
  }

  export type FailedTransactionMaxAggregateInputType = {
    id?: true
    transactionId?: true
    signature?: true
    error?: true
    createdAt?: true
  }

  export type FailedTransactionCountAggregateInputType = {
    id?: true
    transactionId?: true
    signature?: true
    error?: true
    logs?: true
    createdAt?: true
    _all?: true
  }

  export type FailedTransactionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FailedTransaction to aggregate.
     */
    where?: FailedTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FailedTransactions to fetch.
     */
    orderBy?: FailedTransactionOrderByWithRelationInput | FailedTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FailedTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FailedTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FailedTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned FailedTransactions
    **/
    _count?: true | FailedTransactionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FailedTransactionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FailedTransactionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FailedTransactionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FailedTransactionMaxAggregateInputType
  }

  export type GetFailedTransactionAggregateType<T extends FailedTransactionAggregateArgs> = {
        [P in keyof T & keyof AggregateFailedTransaction]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFailedTransaction[P]>
      : GetScalarType<T[P], AggregateFailedTransaction[P]>
  }




  export type FailedTransactionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FailedTransactionWhereInput
    orderBy?: FailedTransactionOrderByWithAggregationInput | FailedTransactionOrderByWithAggregationInput[]
    by: FailedTransactionScalarFieldEnum[] | FailedTransactionScalarFieldEnum
    having?: FailedTransactionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FailedTransactionCountAggregateInputType | true
    _avg?: FailedTransactionAvgAggregateInputType
    _sum?: FailedTransactionSumAggregateInputType
    _min?: FailedTransactionMinAggregateInputType
    _max?: FailedTransactionMaxAggregateInputType
  }

  export type FailedTransactionGroupByOutputType = {
    id: bigint
    transactionId: bigint
    signature: string
    error: string
    logs: JsonValue | null
    createdAt: Date
    _count: FailedTransactionCountAggregateOutputType | null
    _avg: FailedTransactionAvgAggregateOutputType | null
    _sum: FailedTransactionSumAggregateOutputType | null
    _min: FailedTransactionMinAggregateOutputType | null
    _max: FailedTransactionMaxAggregateOutputType | null
  }

  type GetFailedTransactionGroupByPayload<T extends FailedTransactionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FailedTransactionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FailedTransactionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FailedTransactionGroupByOutputType[P]>
            : GetScalarType<T[P], FailedTransactionGroupByOutputType[P]>
        }
      >
    >


  export type FailedTransactionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    transactionId?: boolean
    signature?: boolean
    error?: boolean
    logs?: boolean
    createdAt?: boolean
    transaction?: boolean | TransactionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["failedTransaction"]>

  export type FailedTransactionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    transactionId?: boolean
    signature?: boolean
    error?: boolean
    logs?: boolean
    createdAt?: boolean
    transaction?: boolean | TransactionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["failedTransaction"]>

  export type FailedTransactionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    transactionId?: boolean
    signature?: boolean
    error?: boolean
    logs?: boolean
    createdAt?: boolean
    transaction?: boolean | TransactionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["failedTransaction"]>

  export type FailedTransactionSelectScalar = {
    id?: boolean
    transactionId?: boolean
    signature?: boolean
    error?: boolean
    logs?: boolean
    createdAt?: boolean
  }

  export type FailedTransactionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "transactionId" | "signature" | "error" | "logs" | "createdAt", ExtArgs["result"]["failedTransaction"]>
  export type FailedTransactionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transaction?: boolean | TransactionDefaultArgs<ExtArgs>
  }
  export type FailedTransactionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transaction?: boolean | TransactionDefaultArgs<ExtArgs>
  }
  export type FailedTransactionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transaction?: boolean | TransactionDefaultArgs<ExtArgs>
  }

  export type $FailedTransactionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FailedTransaction"
    objects: {
      transaction: Prisma.$TransactionPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: bigint
      transactionId: bigint
      signature: string
      error: string
      logs: Prisma.JsonValue | null
      createdAt: Date
    }, ExtArgs["result"]["failedTransaction"]>
    composites: {}
  }

  type FailedTransactionGetPayload<S extends boolean | null | undefined | FailedTransactionDefaultArgs> = $Result.GetResult<Prisma.$FailedTransactionPayload, S>

  type FailedTransactionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FailedTransactionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FailedTransactionCountAggregateInputType | true
    }

  export interface FailedTransactionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FailedTransaction'], meta: { name: 'FailedTransaction' } }
    /**
     * Find zero or one FailedTransaction that matches the filter.
     * @param {FailedTransactionFindUniqueArgs} args - Arguments to find a FailedTransaction
     * @example
     * // Get one FailedTransaction
     * const failedTransaction = await prisma.failedTransaction.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FailedTransactionFindUniqueArgs>(args: SelectSubset<T, FailedTransactionFindUniqueArgs<ExtArgs>>): Prisma__FailedTransactionClient<$Result.GetResult<Prisma.$FailedTransactionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one FailedTransaction that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FailedTransactionFindUniqueOrThrowArgs} args - Arguments to find a FailedTransaction
     * @example
     * // Get one FailedTransaction
     * const failedTransaction = await prisma.failedTransaction.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FailedTransactionFindUniqueOrThrowArgs>(args: SelectSubset<T, FailedTransactionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FailedTransactionClient<$Result.GetResult<Prisma.$FailedTransactionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FailedTransaction that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FailedTransactionFindFirstArgs} args - Arguments to find a FailedTransaction
     * @example
     * // Get one FailedTransaction
     * const failedTransaction = await prisma.failedTransaction.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FailedTransactionFindFirstArgs>(args?: SelectSubset<T, FailedTransactionFindFirstArgs<ExtArgs>>): Prisma__FailedTransactionClient<$Result.GetResult<Prisma.$FailedTransactionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FailedTransaction that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FailedTransactionFindFirstOrThrowArgs} args - Arguments to find a FailedTransaction
     * @example
     * // Get one FailedTransaction
     * const failedTransaction = await prisma.failedTransaction.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FailedTransactionFindFirstOrThrowArgs>(args?: SelectSubset<T, FailedTransactionFindFirstOrThrowArgs<ExtArgs>>): Prisma__FailedTransactionClient<$Result.GetResult<Prisma.$FailedTransactionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more FailedTransactions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FailedTransactionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FailedTransactions
     * const failedTransactions = await prisma.failedTransaction.findMany()
     * 
     * // Get first 10 FailedTransactions
     * const failedTransactions = await prisma.failedTransaction.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const failedTransactionWithIdOnly = await prisma.failedTransaction.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FailedTransactionFindManyArgs>(args?: SelectSubset<T, FailedTransactionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FailedTransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a FailedTransaction.
     * @param {FailedTransactionCreateArgs} args - Arguments to create a FailedTransaction.
     * @example
     * // Create one FailedTransaction
     * const FailedTransaction = await prisma.failedTransaction.create({
     *   data: {
     *     // ... data to create a FailedTransaction
     *   }
     * })
     * 
     */
    create<T extends FailedTransactionCreateArgs>(args: SelectSubset<T, FailedTransactionCreateArgs<ExtArgs>>): Prisma__FailedTransactionClient<$Result.GetResult<Prisma.$FailedTransactionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many FailedTransactions.
     * @param {FailedTransactionCreateManyArgs} args - Arguments to create many FailedTransactions.
     * @example
     * // Create many FailedTransactions
     * const failedTransaction = await prisma.failedTransaction.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FailedTransactionCreateManyArgs>(args?: SelectSubset<T, FailedTransactionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many FailedTransactions and returns the data saved in the database.
     * @param {FailedTransactionCreateManyAndReturnArgs} args - Arguments to create many FailedTransactions.
     * @example
     * // Create many FailedTransactions
     * const failedTransaction = await prisma.failedTransaction.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many FailedTransactions and only return the `id`
     * const failedTransactionWithIdOnly = await prisma.failedTransaction.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FailedTransactionCreateManyAndReturnArgs>(args?: SelectSubset<T, FailedTransactionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FailedTransactionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a FailedTransaction.
     * @param {FailedTransactionDeleteArgs} args - Arguments to delete one FailedTransaction.
     * @example
     * // Delete one FailedTransaction
     * const FailedTransaction = await prisma.failedTransaction.delete({
     *   where: {
     *     // ... filter to delete one FailedTransaction
     *   }
     * })
     * 
     */
    delete<T extends FailedTransactionDeleteArgs>(args: SelectSubset<T, FailedTransactionDeleteArgs<ExtArgs>>): Prisma__FailedTransactionClient<$Result.GetResult<Prisma.$FailedTransactionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one FailedTransaction.
     * @param {FailedTransactionUpdateArgs} args - Arguments to update one FailedTransaction.
     * @example
     * // Update one FailedTransaction
     * const failedTransaction = await prisma.failedTransaction.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FailedTransactionUpdateArgs>(args: SelectSubset<T, FailedTransactionUpdateArgs<ExtArgs>>): Prisma__FailedTransactionClient<$Result.GetResult<Prisma.$FailedTransactionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more FailedTransactions.
     * @param {FailedTransactionDeleteManyArgs} args - Arguments to filter FailedTransactions to delete.
     * @example
     * // Delete a few FailedTransactions
     * const { count } = await prisma.failedTransaction.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FailedTransactionDeleteManyArgs>(args?: SelectSubset<T, FailedTransactionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FailedTransactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FailedTransactionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FailedTransactions
     * const failedTransaction = await prisma.failedTransaction.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FailedTransactionUpdateManyArgs>(args: SelectSubset<T, FailedTransactionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FailedTransactions and returns the data updated in the database.
     * @param {FailedTransactionUpdateManyAndReturnArgs} args - Arguments to update many FailedTransactions.
     * @example
     * // Update many FailedTransactions
     * const failedTransaction = await prisma.failedTransaction.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more FailedTransactions and only return the `id`
     * const failedTransactionWithIdOnly = await prisma.failedTransaction.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends FailedTransactionUpdateManyAndReturnArgs>(args: SelectSubset<T, FailedTransactionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FailedTransactionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one FailedTransaction.
     * @param {FailedTransactionUpsertArgs} args - Arguments to update or create a FailedTransaction.
     * @example
     * // Update or create a FailedTransaction
     * const failedTransaction = await prisma.failedTransaction.upsert({
     *   create: {
     *     // ... data to create a FailedTransaction
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FailedTransaction we want to update
     *   }
     * })
     */
    upsert<T extends FailedTransactionUpsertArgs>(args: SelectSubset<T, FailedTransactionUpsertArgs<ExtArgs>>): Prisma__FailedTransactionClient<$Result.GetResult<Prisma.$FailedTransactionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of FailedTransactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FailedTransactionCountArgs} args - Arguments to filter FailedTransactions to count.
     * @example
     * // Count the number of FailedTransactions
     * const count = await prisma.failedTransaction.count({
     *   where: {
     *     // ... the filter for the FailedTransactions we want to count
     *   }
     * })
    **/
    count<T extends FailedTransactionCountArgs>(
      args?: Subset<T, FailedTransactionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FailedTransactionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FailedTransaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FailedTransactionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FailedTransactionAggregateArgs>(args: Subset<T, FailedTransactionAggregateArgs>): Prisma.PrismaPromise<GetFailedTransactionAggregateType<T>>

    /**
     * Group by FailedTransaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FailedTransactionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends FailedTransactionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FailedTransactionGroupByArgs['orderBy'] }
        : { orderBy?: FailedTransactionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, FailedTransactionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFailedTransactionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FailedTransaction model
   */
  readonly fields: FailedTransactionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FailedTransaction.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FailedTransactionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    transaction<T extends TransactionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TransactionDefaultArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the FailedTransaction model
   */
  interface FailedTransactionFieldRefs {
    readonly id: FieldRef<"FailedTransaction", 'BigInt'>
    readonly transactionId: FieldRef<"FailedTransaction", 'BigInt'>
    readonly signature: FieldRef<"FailedTransaction", 'String'>
    readonly error: FieldRef<"FailedTransaction", 'String'>
    readonly logs: FieldRef<"FailedTransaction", 'Json'>
    readonly createdAt: FieldRef<"FailedTransaction", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * FailedTransaction findUnique
   */
  export type FailedTransactionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FailedTransaction
     */
    select?: FailedTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FailedTransaction
     */
    omit?: FailedTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FailedTransactionInclude<ExtArgs> | null
    /**
     * Filter, which FailedTransaction to fetch.
     */
    where: FailedTransactionWhereUniqueInput
  }

  /**
   * FailedTransaction findUniqueOrThrow
   */
  export type FailedTransactionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FailedTransaction
     */
    select?: FailedTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FailedTransaction
     */
    omit?: FailedTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FailedTransactionInclude<ExtArgs> | null
    /**
     * Filter, which FailedTransaction to fetch.
     */
    where: FailedTransactionWhereUniqueInput
  }

  /**
   * FailedTransaction findFirst
   */
  export type FailedTransactionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FailedTransaction
     */
    select?: FailedTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FailedTransaction
     */
    omit?: FailedTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FailedTransactionInclude<ExtArgs> | null
    /**
     * Filter, which FailedTransaction to fetch.
     */
    where?: FailedTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FailedTransactions to fetch.
     */
    orderBy?: FailedTransactionOrderByWithRelationInput | FailedTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FailedTransactions.
     */
    cursor?: FailedTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FailedTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FailedTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FailedTransactions.
     */
    distinct?: FailedTransactionScalarFieldEnum | FailedTransactionScalarFieldEnum[]
  }

  /**
   * FailedTransaction findFirstOrThrow
   */
  export type FailedTransactionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FailedTransaction
     */
    select?: FailedTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FailedTransaction
     */
    omit?: FailedTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FailedTransactionInclude<ExtArgs> | null
    /**
     * Filter, which FailedTransaction to fetch.
     */
    where?: FailedTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FailedTransactions to fetch.
     */
    orderBy?: FailedTransactionOrderByWithRelationInput | FailedTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FailedTransactions.
     */
    cursor?: FailedTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FailedTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FailedTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FailedTransactions.
     */
    distinct?: FailedTransactionScalarFieldEnum | FailedTransactionScalarFieldEnum[]
  }

  /**
   * FailedTransaction findMany
   */
  export type FailedTransactionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FailedTransaction
     */
    select?: FailedTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FailedTransaction
     */
    omit?: FailedTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FailedTransactionInclude<ExtArgs> | null
    /**
     * Filter, which FailedTransactions to fetch.
     */
    where?: FailedTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FailedTransactions to fetch.
     */
    orderBy?: FailedTransactionOrderByWithRelationInput | FailedTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing FailedTransactions.
     */
    cursor?: FailedTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FailedTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FailedTransactions.
     */
    skip?: number
    distinct?: FailedTransactionScalarFieldEnum | FailedTransactionScalarFieldEnum[]
  }

  /**
   * FailedTransaction create
   */
  export type FailedTransactionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FailedTransaction
     */
    select?: FailedTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FailedTransaction
     */
    omit?: FailedTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FailedTransactionInclude<ExtArgs> | null
    /**
     * The data needed to create a FailedTransaction.
     */
    data: XOR<FailedTransactionCreateInput, FailedTransactionUncheckedCreateInput>
  }

  /**
   * FailedTransaction createMany
   */
  export type FailedTransactionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FailedTransactions.
     */
    data: FailedTransactionCreateManyInput | FailedTransactionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FailedTransaction createManyAndReturn
   */
  export type FailedTransactionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FailedTransaction
     */
    select?: FailedTransactionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FailedTransaction
     */
    omit?: FailedTransactionOmit<ExtArgs> | null
    /**
     * The data used to create many FailedTransactions.
     */
    data: FailedTransactionCreateManyInput | FailedTransactionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FailedTransactionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * FailedTransaction update
   */
  export type FailedTransactionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FailedTransaction
     */
    select?: FailedTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FailedTransaction
     */
    omit?: FailedTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FailedTransactionInclude<ExtArgs> | null
    /**
     * The data needed to update a FailedTransaction.
     */
    data: XOR<FailedTransactionUpdateInput, FailedTransactionUncheckedUpdateInput>
    /**
     * Choose, which FailedTransaction to update.
     */
    where: FailedTransactionWhereUniqueInput
  }

  /**
   * FailedTransaction updateMany
   */
  export type FailedTransactionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FailedTransactions.
     */
    data: XOR<FailedTransactionUpdateManyMutationInput, FailedTransactionUncheckedUpdateManyInput>
    /**
     * Filter which FailedTransactions to update
     */
    where?: FailedTransactionWhereInput
    /**
     * Limit how many FailedTransactions to update.
     */
    limit?: number
  }

  /**
   * FailedTransaction updateManyAndReturn
   */
  export type FailedTransactionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FailedTransaction
     */
    select?: FailedTransactionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FailedTransaction
     */
    omit?: FailedTransactionOmit<ExtArgs> | null
    /**
     * The data used to update FailedTransactions.
     */
    data: XOR<FailedTransactionUpdateManyMutationInput, FailedTransactionUncheckedUpdateManyInput>
    /**
     * Filter which FailedTransactions to update
     */
    where?: FailedTransactionWhereInput
    /**
     * Limit how many FailedTransactions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FailedTransactionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * FailedTransaction upsert
   */
  export type FailedTransactionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FailedTransaction
     */
    select?: FailedTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FailedTransaction
     */
    omit?: FailedTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FailedTransactionInclude<ExtArgs> | null
    /**
     * The filter to search for the FailedTransaction to update in case it exists.
     */
    where: FailedTransactionWhereUniqueInput
    /**
     * In case the FailedTransaction found by the `where` argument doesn't exist, create a new FailedTransaction with this data.
     */
    create: XOR<FailedTransactionCreateInput, FailedTransactionUncheckedCreateInput>
    /**
     * In case the FailedTransaction was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FailedTransactionUpdateInput, FailedTransactionUncheckedUpdateInput>
  }

  /**
   * FailedTransaction delete
   */
  export type FailedTransactionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FailedTransaction
     */
    select?: FailedTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FailedTransaction
     */
    omit?: FailedTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FailedTransactionInclude<ExtArgs> | null
    /**
     * Filter which FailedTransaction to delete.
     */
    where: FailedTransactionWhereUniqueInput
  }

  /**
   * FailedTransaction deleteMany
   */
  export type FailedTransactionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FailedTransactions to delete
     */
    where?: FailedTransactionWhereInput
    /**
     * Limit how many FailedTransactions to delete.
     */
    limit?: number
  }

  /**
   * FailedTransaction without action
   */
  export type FailedTransactionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FailedTransaction
     */
    select?: FailedTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FailedTransaction
     */
    omit?: FailedTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FailedTransactionInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const TransactionScalarFieldEnum: {
    id: 'id',
    signature: 'signature',
    slot: 'slot',
    blockTime: 'blockTime',
    feeLamports: 'feeLamports',
    status: 'status',
    error: 'error',
    computeUnits: 'computeUnits',
    numInstructions: 'numInstructions',
    preBalances: 'preBalances',
    postBalances: 'postBalances',
    accountKeys: 'accountKeys',
    programIds: 'programIds',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type TransactionScalarFieldEnum = (typeof TransactionScalarFieldEnum)[keyof typeof TransactionScalarFieldEnum]


  export const LargeTransferScalarFieldEnum: {
    id: 'id',
    transactionId: 'transactionId',
    signature: 'signature',
    fromAccount: 'fromAccount',
    toAccount: 'toAccount',
    amountLamports: 'amountLamports',
    createdAt: 'createdAt'
  };

  export type LargeTransferScalarFieldEnum = (typeof LargeTransferScalarFieldEnum)[keyof typeof LargeTransferScalarFieldEnum]


  export const MemoScalarFieldEnum: {
    id: 'id',
    transactionId: 'transactionId',
    signature: 'signature',
    memo: 'memo',
    programId: 'programId',
    createdAt: 'createdAt'
  };

  export type MemoScalarFieldEnum = (typeof MemoScalarFieldEnum)[keyof typeof MemoScalarFieldEnum]


  export const AccountSnapshotScalarFieldEnum: {
    id: 'id',
    pubkey: 'pubkey',
    owner: 'owner',
    lamports: 'lamports',
    slotUpdated: 'slotUpdated',
    transactionSig: 'transactionSig',
    createdAt: 'createdAt'
  };

  export type AccountSnapshotScalarFieldEnum = (typeof AccountSnapshotScalarFieldEnum)[keyof typeof AccountSnapshotScalarFieldEnum]


  export const FailedTransactionScalarFieldEnum: {
    id: 'id',
    transactionId: 'transactionId',
    signature: 'signature',
    error: 'error',
    logs: 'logs',
    createdAt: 'createdAt'
  };

  export type FailedTransactionScalarFieldEnum = (typeof FailedTransactionScalarFieldEnum)[keyof typeof FailedTransactionScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'BigInt'
   */
  export type BigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt'>
    


  /**
   * Reference to a field of type 'BigInt[]'
   */
  export type ListBigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'TxStatus'
   */
  export type EnumTxStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TxStatus'>
    


  /**
   * Reference to a field of type 'TxStatus[]'
   */
  export type ListEnumTxStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TxStatus[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type TransactionWhereInput = {
    AND?: TransactionWhereInput | TransactionWhereInput[]
    OR?: TransactionWhereInput[]
    NOT?: TransactionWhereInput | TransactionWhereInput[]
    id?: BigIntFilter<"Transaction"> | bigint | number
    signature?: StringFilter<"Transaction"> | string
    slot?: BigIntFilter<"Transaction"> | bigint | number
    blockTime?: DateTimeNullableFilter<"Transaction"> | Date | string | null
    feeLamports?: BigIntFilter<"Transaction"> | bigint | number
    status?: EnumTxStatusFilter<"Transaction"> | $Enums.TxStatus
    error?: StringNullableFilter<"Transaction"> | string | null
    computeUnits?: BigIntNullableFilter<"Transaction"> | bigint | number | null
    numInstructions?: IntNullableFilter<"Transaction"> | number | null
    preBalances?: JsonNullableFilter<"Transaction">
    postBalances?: JsonNullableFilter<"Transaction">
    accountKeys?: JsonNullableFilter<"Transaction">
    programIds?: JsonNullableFilter<"Transaction">
    createdAt?: DateTimeFilter<"Transaction"> | Date | string
    updatedAt?: DateTimeFilter<"Transaction"> | Date | string
    largeTransfers?: LargeTransferListRelationFilter
    memos?: MemoListRelationFilter
    failure?: XOR<FailedTransactionNullableScalarRelationFilter, FailedTransactionWhereInput> | null
  }

  export type TransactionOrderByWithRelationInput = {
    id?: SortOrder
    signature?: SortOrder
    slot?: SortOrder
    blockTime?: SortOrderInput | SortOrder
    feeLamports?: SortOrder
    status?: SortOrder
    error?: SortOrderInput | SortOrder
    computeUnits?: SortOrderInput | SortOrder
    numInstructions?: SortOrderInput | SortOrder
    preBalances?: SortOrderInput | SortOrder
    postBalances?: SortOrderInput | SortOrder
    accountKeys?: SortOrderInput | SortOrder
    programIds?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    largeTransfers?: LargeTransferOrderByRelationAggregateInput
    memos?: MemoOrderByRelationAggregateInput
    failure?: FailedTransactionOrderByWithRelationInput
  }

  export type TransactionWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number
    signature?: string
    AND?: TransactionWhereInput | TransactionWhereInput[]
    OR?: TransactionWhereInput[]
    NOT?: TransactionWhereInput | TransactionWhereInput[]
    slot?: BigIntFilter<"Transaction"> | bigint | number
    blockTime?: DateTimeNullableFilter<"Transaction"> | Date | string | null
    feeLamports?: BigIntFilter<"Transaction"> | bigint | number
    status?: EnumTxStatusFilter<"Transaction"> | $Enums.TxStatus
    error?: StringNullableFilter<"Transaction"> | string | null
    computeUnits?: BigIntNullableFilter<"Transaction"> | bigint | number | null
    numInstructions?: IntNullableFilter<"Transaction"> | number | null
    preBalances?: JsonNullableFilter<"Transaction">
    postBalances?: JsonNullableFilter<"Transaction">
    accountKeys?: JsonNullableFilter<"Transaction">
    programIds?: JsonNullableFilter<"Transaction">
    createdAt?: DateTimeFilter<"Transaction"> | Date | string
    updatedAt?: DateTimeFilter<"Transaction"> | Date | string
    largeTransfers?: LargeTransferListRelationFilter
    memos?: MemoListRelationFilter
    failure?: XOR<FailedTransactionNullableScalarRelationFilter, FailedTransactionWhereInput> | null
  }, "id" | "signature">

  export type TransactionOrderByWithAggregationInput = {
    id?: SortOrder
    signature?: SortOrder
    slot?: SortOrder
    blockTime?: SortOrderInput | SortOrder
    feeLamports?: SortOrder
    status?: SortOrder
    error?: SortOrderInput | SortOrder
    computeUnits?: SortOrderInput | SortOrder
    numInstructions?: SortOrderInput | SortOrder
    preBalances?: SortOrderInput | SortOrder
    postBalances?: SortOrderInput | SortOrder
    accountKeys?: SortOrderInput | SortOrder
    programIds?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: TransactionCountOrderByAggregateInput
    _avg?: TransactionAvgOrderByAggregateInput
    _max?: TransactionMaxOrderByAggregateInput
    _min?: TransactionMinOrderByAggregateInput
    _sum?: TransactionSumOrderByAggregateInput
  }

  export type TransactionScalarWhereWithAggregatesInput = {
    AND?: TransactionScalarWhereWithAggregatesInput | TransactionScalarWhereWithAggregatesInput[]
    OR?: TransactionScalarWhereWithAggregatesInput[]
    NOT?: TransactionScalarWhereWithAggregatesInput | TransactionScalarWhereWithAggregatesInput[]
    id?: BigIntWithAggregatesFilter<"Transaction"> | bigint | number
    signature?: StringWithAggregatesFilter<"Transaction"> | string
    slot?: BigIntWithAggregatesFilter<"Transaction"> | bigint | number
    blockTime?: DateTimeNullableWithAggregatesFilter<"Transaction"> | Date | string | null
    feeLamports?: BigIntWithAggregatesFilter<"Transaction"> | bigint | number
    status?: EnumTxStatusWithAggregatesFilter<"Transaction"> | $Enums.TxStatus
    error?: StringNullableWithAggregatesFilter<"Transaction"> | string | null
    computeUnits?: BigIntNullableWithAggregatesFilter<"Transaction"> | bigint | number | null
    numInstructions?: IntNullableWithAggregatesFilter<"Transaction"> | number | null
    preBalances?: JsonNullableWithAggregatesFilter<"Transaction">
    postBalances?: JsonNullableWithAggregatesFilter<"Transaction">
    accountKeys?: JsonNullableWithAggregatesFilter<"Transaction">
    programIds?: JsonNullableWithAggregatesFilter<"Transaction">
    createdAt?: DateTimeWithAggregatesFilter<"Transaction"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Transaction"> | Date | string
  }

  export type LargeTransferWhereInput = {
    AND?: LargeTransferWhereInput | LargeTransferWhereInput[]
    OR?: LargeTransferWhereInput[]
    NOT?: LargeTransferWhereInput | LargeTransferWhereInput[]
    id?: BigIntFilter<"LargeTransfer"> | bigint | number
    transactionId?: BigIntFilter<"LargeTransfer"> | bigint | number
    signature?: StringFilter<"LargeTransfer"> | string
    fromAccount?: StringFilter<"LargeTransfer"> | string
    toAccount?: StringFilter<"LargeTransfer"> | string
    amountLamports?: BigIntFilter<"LargeTransfer"> | bigint | number
    createdAt?: DateTimeFilter<"LargeTransfer"> | Date | string
    transaction?: XOR<TransactionScalarRelationFilter, TransactionWhereInput>
  }

  export type LargeTransferOrderByWithRelationInput = {
    id?: SortOrder
    transactionId?: SortOrder
    signature?: SortOrder
    fromAccount?: SortOrder
    toAccount?: SortOrder
    amountLamports?: SortOrder
    createdAt?: SortOrder
    transaction?: TransactionOrderByWithRelationInput
  }

  export type LargeTransferWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number
    AND?: LargeTransferWhereInput | LargeTransferWhereInput[]
    OR?: LargeTransferWhereInput[]
    NOT?: LargeTransferWhereInput | LargeTransferWhereInput[]
    transactionId?: BigIntFilter<"LargeTransfer"> | bigint | number
    signature?: StringFilter<"LargeTransfer"> | string
    fromAccount?: StringFilter<"LargeTransfer"> | string
    toAccount?: StringFilter<"LargeTransfer"> | string
    amountLamports?: BigIntFilter<"LargeTransfer"> | bigint | number
    createdAt?: DateTimeFilter<"LargeTransfer"> | Date | string
    transaction?: XOR<TransactionScalarRelationFilter, TransactionWhereInput>
  }, "id">

  export type LargeTransferOrderByWithAggregationInput = {
    id?: SortOrder
    transactionId?: SortOrder
    signature?: SortOrder
    fromAccount?: SortOrder
    toAccount?: SortOrder
    amountLamports?: SortOrder
    createdAt?: SortOrder
    _count?: LargeTransferCountOrderByAggregateInput
    _avg?: LargeTransferAvgOrderByAggregateInput
    _max?: LargeTransferMaxOrderByAggregateInput
    _min?: LargeTransferMinOrderByAggregateInput
    _sum?: LargeTransferSumOrderByAggregateInput
  }

  export type LargeTransferScalarWhereWithAggregatesInput = {
    AND?: LargeTransferScalarWhereWithAggregatesInput | LargeTransferScalarWhereWithAggregatesInput[]
    OR?: LargeTransferScalarWhereWithAggregatesInput[]
    NOT?: LargeTransferScalarWhereWithAggregatesInput | LargeTransferScalarWhereWithAggregatesInput[]
    id?: BigIntWithAggregatesFilter<"LargeTransfer"> | bigint | number
    transactionId?: BigIntWithAggregatesFilter<"LargeTransfer"> | bigint | number
    signature?: StringWithAggregatesFilter<"LargeTransfer"> | string
    fromAccount?: StringWithAggregatesFilter<"LargeTransfer"> | string
    toAccount?: StringWithAggregatesFilter<"LargeTransfer"> | string
    amountLamports?: BigIntWithAggregatesFilter<"LargeTransfer"> | bigint | number
    createdAt?: DateTimeWithAggregatesFilter<"LargeTransfer"> | Date | string
  }

  export type MemoWhereInput = {
    AND?: MemoWhereInput | MemoWhereInput[]
    OR?: MemoWhereInput[]
    NOT?: MemoWhereInput | MemoWhereInput[]
    id?: BigIntFilter<"Memo"> | bigint | number
    transactionId?: BigIntFilter<"Memo"> | bigint | number
    signature?: StringFilter<"Memo"> | string
    memo?: StringFilter<"Memo"> | string
    programId?: StringFilter<"Memo"> | string
    createdAt?: DateTimeFilter<"Memo"> | Date | string
    transaction?: XOR<TransactionScalarRelationFilter, TransactionWhereInput>
  }

  export type MemoOrderByWithRelationInput = {
    id?: SortOrder
    transactionId?: SortOrder
    signature?: SortOrder
    memo?: SortOrder
    programId?: SortOrder
    createdAt?: SortOrder
    transaction?: TransactionOrderByWithRelationInput
  }

  export type MemoWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number
    AND?: MemoWhereInput | MemoWhereInput[]
    OR?: MemoWhereInput[]
    NOT?: MemoWhereInput | MemoWhereInput[]
    transactionId?: BigIntFilter<"Memo"> | bigint | number
    signature?: StringFilter<"Memo"> | string
    memo?: StringFilter<"Memo"> | string
    programId?: StringFilter<"Memo"> | string
    createdAt?: DateTimeFilter<"Memo"> | Date | string
    transaction?: XOR<TransactionScalarRelationFilter, TransactionWhereInput>
  }, "id">

  export type MemoOrderByWithAggregationInput = {
    id?: SortOrder
    transactionId?: SortOrder
    signature?: SortOrder
    memo?: SortOrder
    programId?: SortOrder
    createdAt?: SortOrder
    _count?: MemoCountOrderByAggregateInput
    _avg?: MemoAvgOrderByAggregateInput
    _max?: MemoMaxOrderByAggregateInput
    _min?: MemoMinOrderByAggregateInput
    _sum?: MemoSumOrderByAggregateInput
  }

  export type MemoScalarWhereWithAggregatesInput = {
    AND?: MemoScalarWhereWithAggregatesInput | MemoScalarWhereWithAggregatesInput[]
    OR?: MemoScalarWhereWithAggregatesInput[]
    NOT?: MemoScalarWhereWithAggregatesInput | MemoScalarWhereWithAggregatesInput[]
    id?: BigIntWithAggregatesFilter<"Memo"> | bigint | number
    transactionId?: BigIntWithAggregatesFilter<"Memo"> | bigint | number
    signature?: StringWithAggregatesFilter<"Memo"> | string
    memo?: StringWithAggregatesFilter<"Memo"> | string
    programId?: StringWithAggregatesFilter<"Memo"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Memo"> | Date | string
  }

  export type AccountSnapshotWhereInput = {
    AND?: AccountSnapshotWhereInput | AccountSnapshotWhereInput[]
    OR?: AccountSnapshotWhereInput[]
    NOT?: AccountSnapshotWhereInput | AccountSnapshotWhereInput[]
    id?: BigIntFilter<"AccountSnapshot"> | bigint | number
    pubkey?: StringFilter<"AccountSnapshot"> | string
    owner?: StringNullableFilter<"AccountSnapshot"> | string | null
    lamports?: BigIntNullableFilter<"AccountSnapshot"> | bigint | number | null
    slotUpdated?: BigIntFilter<"AccountSnapshot"> | bigint | number
    transactionSig?: StringNullableFilter<"AccountSnapshot"> | string | null
    createdAt?: DateTimeFilter<"AccountSnapshot"> | Date | string
  }

  export type AccountSnapshotOrderByWithRelationInput = {
    id?: SortOrder
    pubkey?: SortOrder
    owner?: SortOrderInput | SortOrder
    lamports?: SortOrderInput | SortOrder
    slotUpdated?: SortOrder
    transactionSig?: SortOrderInput | SortOrder
    createdAt?: SortOrder
  }

  export type AccountSnapshotWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number
    AND?: AccountSnapshotWhereInput | AccountSnapshotWhereInput[]
    OR?: AccountSnapshotWhereInput[]
    NOT?: AccountSnapshotWhereInput | AccountSnapshotWhereInput[]
    pubkey?: StringFilter<"AccountSnapshot"> | string
    owner?: StringNullableFilter<"AccountSnapshot"> | string | null
    lamports?: BigIntNullableFilter<"AccountSnapshot"> | bigint | number | null
    slotUpdated?: BigIntFilter<"AccountSnapshot"> | bigint | number
    transactionSig?: StringNullableFilter<"AccountSnapshot"> | string | null
    createdAt?: DateTimeFilter<"AccountSnapshot"> | Date | string
  }, "id">

  export type AccountSnapshotOrderByWithAggregationInput = {
    id?: SortOrder
    pubkey?: SortOrder
    owner?: SortOrderInput | SortOrder
    lamports?: SortOrderInput | SortOrder
    slotUpdated?: SortOrder
    transactionSig?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: AccountSnapshotCountOrderByAggregateInput
    _avg?: AccountSnapshotAvgOrderByAggregateInput
    _max?: AccountSnapshotMaxOrderByAggregateInput
    _min?: AccountSnapshotMinOrderByAggregateInput
    _sum?: AccountSnapshotSumOrderByAggregateInput
  }

  export type AccountSnapshotScalarWhereWithAggregatesInput = {
    AND?: AccountSnapshotScalarWhereWithAggregatesInput | AccountSnapshotScalarWhereWithAggregatesInput[]
    OR?: AccountSnapshotScalarWhereWithAggregatesInput[]
    NOT?: AccountSnapshotScalarWhereWithAggregatesInput | AccountSnapshotScalarWhereWithAggregatesInput[]
    id?: BigIntWithAggregatesFilter<"AccountSnapshot"> | bigint | number
    pubkey?: StringWithAggregatesFilter<"AccountSnapshot"> | string
    owner?: StringNullableWithAggregatesFilter<"AccountSnapshot"> | string | null
    lamports?: BigIntNullableWithAggregatesFilter<"AccountSnapshot"> | bigint | number | null
    slotUpdated?: BigIntWithAggregatesFilter<"AccountSnapshot"> | bigint | number
    transactionSig?: StringNullableWithAggregatesFilter<"AccountSnapshot"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"AccountSnapshot"> | Date | string
  }

  export type FailedTransactionWhereInput = {
    AND?: FailedTransactionWhereInput | FailedTransactionWhereInput[]
    OR?: FailedTransactionWhereInput[]
    NOT?: FailedTransactionWhereInput | FailedTransactionWhereInput[]
    id?: BigIntFilter<"FailedTransaction"> | bigint | number
    transactionId?: BigIntFilter<"FailedTransaction"> | bigint | number
    signature?: StringFilter<"FailedTransaction"> | string
    error?: StringFilter<"FailedTransaction"> | string
    logs?: JsonNullableFilter<"FailedTransaction">
    createdAt?: DateTimeFilter<"FailedTransaction"> | Date | string
    transaction?: XOR<TransactionScalarRelationFilter, TransactionWhereInput>
  }

  export type FailedTransactionOrderByWithRelationInput = {
    id?: SortOrder
    transactionId?: SortOrder
    signature?: SortOrder
    error?: SortOrder
    logs?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    transaction?: TransactionOrderByWithRelationInput
  }

  export type FailedTransactionWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number
    transactionId?: bigint | number
    signature?: string
    AND?: FailedTransactionWhereInput | FailedTransactionWhereInput[]
    OR?: FailedTransactionWhereInput[]
    NOT?: FailedTransactionWhereInput | FailedTransactionWhereInput[]
    error?: StringFilter<"FailedTransaction"> | string
    logs?: JsonNullableFilter<"FailedTransaction">
    createdAt?: DateTimeFilter<"FailedTransaction"> | Date | string
    transaction?: XOR<TransactionScalarRelationFilter, TransactionWhereInput>
  }, "id" | "transactionId" | "signature">

  export type FailedTransactionOrderByWithAggregationInput = {
    id?: SortOrder
    transactionId?: SortOrder
    signature?: SortOrder
    error?: SortOrder
    logs?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: FailedTransactionCountOrderByAggregateInput
    _avg?: FailedTransactionAvgOrderByAggregateInput
    _max?: FailedTransactionMaxOrderByAggregateInput
    _min?: FailedTransactionMinOrderByAggregateInput
    _sum?: FailedTransactionSumOrderByAggregateInput
  }

  export type FailedTransactionScalarWhereWithAggregatesInput = {
    AND?: FailedTransactionScalarWhereWithAggregatesInput | FailedTransactionScalarWhereWithAggregatesInput[]
    OR?: FailedTransactionScalarWhereWithAggregatesInput[]
    NOT?: FailedTransactionScalarWhereWithAggregatesInput | FailedTransactionScalarWhereWithAggregatesInput[]
    id?: BigIntWithAggregatesFilter<"FailedTransaction"> | bigint | number
    transactionId?: BigIntWithAggregatesFilter<"FailedTransaction"> | bigint | number
    signature?: StringWithAggregatesFilter<"FailedTransaction"> | string
    error?: StringWithAggregatesFilter<"FailedTransaction"> | string
    logs?: JsonNullableWithAggregatesFilter<"FailedTransaction">
    createdAt?: DateTimeWithAggregatesFilter<"FailedTransaction"> | Date | string
  }

  export type TransactionCreateInput = {
    id?: bigint | number
    signature: string
    slot: bigint | number
    blockTime?: Date | string | null
    feeLamports: bigint | number
    status: $Enums.TxStatus
    error?: string | null
    computeUnits?: bigint | number | null
    numInstructions?: number | null
    preBalances?: NullableJsonNullValueInput | InputJsonValue
    postBalances?: NullableJsonNullValueInput | InputJsonValue
    accountKeys?: NullableJsonNullValueInput | InputJsonValue
    programIds?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    largeTransfers?: LargeTransferCreateNestedManyWithoutTransactionInput
    memos?: MemoCreateNestedManyWithoutTransactionInput
    failure?: FailedTransactionCreateNestedOneWithoutTransactionInput
  }

  export type TransactionUncheckedCreateInput = {
    id?: bigint | number
    signature: string
    slot: bigint | number
    blockTime?: Date | string | null
    feeLamports: bigint | number
    status: $Enums.TxStatus
    error?: string | null
    computeUnits?: bigint | number | null
    numInstructions?: number | null
    preBalances?: NullableJsonNullValueInput | InputJsonValue
    postBalances?: NullableJsonNullValueInput | InputJsonValue
    accountKeys?: NullableJsonNullValueInput | InputJsonValue
    programIds?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    largeTransfers?: LargeTransferUncheckedCreateNestedManyWithoutTransactionInput
    memos?: MemoUncheckedCreateNestedManyWithoutTransactionInput
    failure?: FailedTransactionUncheckedCreateNestedOneWithoutTransactionInput
  }

  export type TransactionUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    slot?: BigIntFieldUpdateOperationsInput | bigint | number
    blockTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    feeLamports?: BigIntFieldUpdateOperationsInput | bigint | number
    status?: EnumTxStatusFieldUpdateOperationsInput | $Enums.TxStatus
    error?: NullableStringFieldUpdateOperationsInput | string | null
    computeUnits?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    numInstructions?: NullableIntFieldUpdateOperationsInput | number | null
    preBalances?: NullableJsonNullValueInput | InputJsonValue
    postBalances?: NullableJsonNullValueInput | InputJsonValue
    accountKeys?: NullableJsonNullValueInput | InputJsonValue
    programIds?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    largeTransfers?: LargeTransferUpdateManyWithoutTransactionNestedInput
    memos?: MemoUpdateManyWithoutTransactionNestedInput
    failure?: FailedTransactionUpdateOneWithoutTransactionNestedInput
  }

  export type TransactionUncheckedUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    slot?: BigIntFieldUpdateOperationsInput | bigint | number
    blockTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    feeLamports?: BigIntFieldUpdateOperationsInput | bigint | number
    status?: EnumTxStatusFieldUpdateOperationsInput | $Enums.TxStatus
    error?: NullableStringFieldUpdateOperationsInput | string | null
    computeUnits?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    numInstructions?: NullableIntFieldUpdateOperationsInput | number | null
    preBalances?: NullableJsonNullValueInput | InputJsonValue
    postBalances?: NullableJsonNullValueInput | InputJsonValue
    accountKeys?: NullableJsonNullValueInput | InputJsonValue
    programIds?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    largeTransfers?: LargeTransferUncheckedUpdateManyWithoutTransactionNestedInput
    memos?: MemoUncheckedUpdateManyWithoutTransactionNestedInput
    failure?: FailedTransactionUncheckedUpdateOneWithoutTransactionNestedInput
  }

  export type TransactionCreateManyInput = {
    id?: bigint | number
    signature: string
    slot: bigint | number
    blockTime?: Date | string | null
    feeLamports: bigint | number
    status: $Enums.TxStatus
    error?: string | null
    computeUnits?: bigint | number | null
    numInstructions?: number | null
    preBalances?: NullableJsonNullValueInput | InputJsonValue
    postBalances?: NullableJsonNullValueInput | InputJsonValue
    accountKeys?: NullableJsonNullValueInput | InputJsonValue
    programIds?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TransactionUpdateManyMutationInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    slot?: BigIntFieldUpdateOperationsInput | bigint | number
    blockTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    feeLamports?: BigIntFieldUpdateOperationsInput | bigint | number
    status?: EnumTxStatusFieldUpdateOperationsInput | $Enums.TxStatus
    error?: NullableStringFieldUpdateOperationsInput | string | null
    computeUnits?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    numInstructions?: NullableIntFieldUpdateOperationsInput | number | null
    preBalances?: NullableJsonNullValueInput | InputJsonValue
    postBalances?: NullableJsonNullValueInput | InputJsonValue
    accountKeys?: NullableJsonNullValueInput | InputJsonValue
    programIds?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionUncheckedUpdateManyInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    slot?: BigIntFieldUpdateOperationsInput | bigint | number
    blockTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    feeLamports?: BigIntFieldUpdateOperationsInput | bigint | number
    status?: EnumTxStatusFieldUpdateOperationsInput | $Enums.TxStatus
    error?: NullableStringFieldUpdateOperationsInput | string | null
    computeUnits?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    numInstructions?: NullableIntFieldUpdateOperationsInput | number | null
    preBalances?: NullableJsonNullValueInput | InputJsonValue
    postBalances?: NullableJsonNullValueInput | InputJsonValue
    accountKeys?: NullableJsonNullValueInput | InputJsonValue
    programIds?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LargeTransferCreateInput = {
    id?: bigint | number
    signature: string
    fromAccount: string
    toAccount: string
    amountLamports: bigint | number
    createdAt?: Date | string
    transaction: TransactionCreateNestedOneWithoutLargeTransfersInput
  }

  export type LargeTransferUncheckedCreateInput = {
    id?: bigint | number
    transactionId: bigint | number
    signature: string
    fromAccount: string
    toAccount: string
    amountLamports: bigint | number
    createdAt?: Date | string
  }

  export type LargeTransferUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    fromAccount?: StringFieldUpdateOperationsInput | string
    toAccount?: StringFieldUpdateOperationsInput | string
    amountLamports?: BigIntFieldUpdateOperationsInput | bigint | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transaction?: TransactionUpdateOneRequiredWithoutLargeTransfersNestedInput
  }

  export type LargeTransferUncheckedUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    transactionId?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    fromAccount?: StringFieldUpdateOperationsInput | string
    toAccount?: StringFieldUpdateOperationsInput | string
    amountLamports?: BigIntFieldUpdateOperationsInput | bigint | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LargeTransferCreateManyInput = {
    id?: bigint | number
    transactionId: bigint | number
    signature: string
    fromAccount: string
    toAccount: string
    amountLamports: bigint | number
    createdAt?: Date | string
  }

  export type LargeTransferUpdateManyMutationInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    fromAccount?: StringFieldUpdateOperationsInput | string
    toAccount?: StringFieldUpdateOperationsInput | string
    amountLamports?: BigIntFieldUpdateOperationsInput | bigint | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LargeTransferUncheckedUpdateManyInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    transactionId?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    fromAccount?: StringFieldUpdateOperationsInput | string
    toAccount?: StringFieldUpdateOperationsInput | string
    amountLamports?: BigIntFieldUpdateOperationsInput | bigint | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MemoCreateInput = {
    id?: bigint | number
    signature: string
    memo: string
    programId: string
    createdAt?: Date | string
    transaction: TransactionCreateNestedOneWithoutMemosInput
  }

  export type MemoUncheckedCreateInput = {
    id?: bigint | number
    transactionId: bigint | number
    signature: string
    memo: string
    programId: string
    createdAt?: Date | string
  }

  export type MemoUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    memo?: StringFieldUpdateOperationsInput | string
    programId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transaction?: TransactionUpdateOneRequiredWithoutMemosNestedInput
  }

  export type MemoUncheckedUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    transactionId?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    memo?: StringFieldUpdateOperationsInput | string
    programId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MemoCreateManyInput = {
    id?: bigint | number
    transactionId: bigint | number
    signature: string
    memo: string
    programId: string
    createdAt?: Date | string
  }

  export type MemoUpdateManyMutationInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    memo?: StringFieldUpdateOperationsInput | string
    programId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MemoUncheckedUpdateManyInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    transactionId?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    memo?: StringFieldUpdateOperationsInput | string
    programId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AccountSnapshotCreateInput = {
    id?: bigint | number
    pubkey: string
    owner?: string | null
    lamports?: bigint | number | null
    slotUpdated: bigint | number
    transactionSig?: string | null
    createdAt?: Date | string
  }

  export type AccountSnapshotUncheckedCreateInput = {
    id?: bigint | number
    pubkey: string
    owner?: string | null
    lamports?: bigint | number | null
    slotUpdated: bigint | number
    transactionSig?: string | null
    createdAt?: Date | string
  }

  export type AccountSnapshotUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    pubkey?: StringFieldUpdateOperationsInput | string
    owner?: NullableStringFieldUpdateOperationsInput | string | null
    lamports?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    slotUpdated?: BigIntFieldUpdateOperationsInput | bigint | number
    transactionSig?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AccountSnapshotUncheckedUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    pubkey?: StringFieldUpdateOperationsInput | string
    owner?: NullableStringFieldUpdateOperationsInput | string | null
    lamports?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    slotUpdated?: BigIntFieldUpdateOperationsInput | bigint | number
    transactionSig?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AccountSnapshotCreateManyInput = {
    id?: bigint | number
    pubkey: string
    owner?: string | null
    lamports?: bigint | number | null
    slotUpdated: bigint | number
    transactionSig?: string | null
    createdAt?: Date | string
  }

  export type AccountSnapshotUpdateManyMutationInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    pubkey?: StringFieldUpdateOperationsInput | string
    owner?: NullableStringFieldUpdateOperationsInput | string | null
    lamports?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    slotUpdated?: BigIntFieldUpdateOperationsInput | bigint | number
    transactionSig?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AccountSnapshotUncheckedUpdateManyInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    pubkey?: StringFieldUpdateOperationsInput | string
    owner?: NullableStringFieldUpdateOperationsInput | string | null
    lamports?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    slotUpdated?: BigIntFieldUpdateOperationsInput | bigint | number
    transactionSig?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FailedTransactionCreateInput = {
    id?: bigint | number
    signature: string
    error: string
    logs?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    transaction: TransactionCreateNestedOneWithoutFailureInput
  }

  export type FailedTransactionUncheckedCreateInput = {
    id?: bigint | number
    transactionId: bigint | number
    signature: string
    error: string
    logs?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type FailedTransactionUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    error?: StringFieldUpdateOperationsInput | string
    logs?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transaction?: TransactionUpdateOneRequiredWithoutFailureNestedInput
  }

  export type FailedTransactionUncheckedUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    transactionId?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    error?: StringFieldUpdateOperationsInput | string
    logs?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FailedTransactionCreateManyInput = {
    id?: bigint | number
    transactionId: bigint | number
    signature: string
    error: string
    logs?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type FailedTransactionUpdateManyMutationInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    error?: StringFieldUpdateOperationsInput | string
    logs?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FailedTransactionUncheckedUpdateManyInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    transactionId?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    error?: StringFieldUpdateOperationsInput | string
    logs?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntFilter<$PrismaModel> | bigint | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type EnumTxStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.TxStatus | EnumTxStatusFieldRefInput<$PrismaModel>
    in?: $Enums.TxStatus[] | ListEnumTxStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.TxStatus[] | ListEnumTxStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumTxStatusFilter<$PrismaModel> | $Enums.TxStatus
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type BigIntNullableFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel> | null
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel> | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableFilter<$PrismaModel> | bigint | number | null
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type LargeTransferListRelationFilter = {
    every?: LargeTransferWhereInput
    some?: LargeTransferWhereInput
    none?: LargeTransferWhereInput
  }

  export type MemoListRelationFilter = {
    every?: MemoWhereInput
    some?: MemoWhereInput
    none?: MemoWhereInput
  }

  export type FailedTransactionNullableScalarRelationFilter = {
    is?: FailedTransactionWhereInput | null
    isNot?: FailedTransactionWhereInput | null
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type LargeTransferOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type MemoOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TransactionCountOrderByAggregateInput = {
    id?: SortOrder
    signature?: SortOrder
    slot?: SortOrder
    blockTime?: SortOrder
    feeLamports?: SortOrder
    status?: SortOrder
    error?: SortOrder
    computeUnits?: SortOrder
    numInstructions?: SortOrder
    preBalances?: SortOrder
    postBalances?: SortOrder
    accountKeys?: SortOrder
    programIds?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TransactionAvgOrderByAggregateInput = {
    id?: SortOrder
    slot?: SortOrder
    feeLamports?: SortOrder
    computeUnits?: SortOrder
    numInstructions?: SortOrder
  }

  export type TransactionMaxOrderByAggregateInput = {
    id?: SortOrder
    signature?: SortOrder
    slot?: SortOrder
    blockTime?: SortOrder
    feeLamports?: SortOrder
    status?: SortOrder
    error?: SortOrder
    computeUnits?: SortOrder
    numInstructions?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TransactionMinOrderByAggregateInput = {
    id?: SortOrder
    signature?: SortOrder
    slot?: SortOrder
    blockTime?: SortOrder
    feeLamports?: SortOrder
    status?: SortOrder
    error?: SortOrder
    computeUnits?: SortOrder
    numInstructions?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TransactionSumOrderByAggregateInput = {
    id?: SortOrder
    slot?: SortOrder
    feeLamports?: SortOrder
    computeUnits?: SortOrder
    numInstructions?: SortOrder
  }

  export type BigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedBigIntFilter<$PrismaModel>
    _min?: NestedBigIntFilter<$PrismaModel>
    _max?: NestedBigIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type EnumTxStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TxStatus | EnumTxStatusFieldRefInput<$PrismaModel>
    in?: $Enums.TxStatus[] | ListEnumTxStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.TxStatus[] | ListEnumTxStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumTxStatusWithAggregatesFilter<$PrismaModel> | $Enums.TxStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTxStatusFilter<$PrismaModel>
    _max?: NestedEnumTxStatusFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type BigIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel> | null
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel> | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableWithAggregatesFilter<$PrismaModel> | bigint | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedBigIntNullableFilter<$PrismaModel>
    _min?: NestedBigIntNullableFilter<$PrismaModel>
    _max?: NestedBigIntNullableFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type TransactionScalarRelationFilter = {
    is?: TransactionWhereInput
    isNot?: TransactionWhereInput
  }

  export type LargeTransferCountOrderByAggregateInput = {
    id?: SortOrder
    transactionId?: SortOrder
    signature?: SortOrder
    fromAccount?: SortOrder
    toAccount?: SortOrder
    amountLamports?: SortOrder
    createdAt?: SortOrder
  }

  export type LargeTransferAvgOrderByAggregateInput = {
    id?: SortOrder
    transactionId?: SortOrder
    amountLamports?: SortOrder
  }

  export type LargeTransferMaxOrderByAggregateInput = {
    id?: SortOrder
    transactionId?: SortOrder
    signature?: SortOrder
    fromAccount?: SortOrder
    toAccount?: SortOrder
    amountLamports?: SortOrder
    createdAt?: SortOrder
  }

  export type LargeTransferMinOrderByAggregateInput = {
    id?: SortOrder
    transactionId?: SortOrder
    signature?: SortOrder
    fromAccount?: SortOrder
    toAccount?: SortOrder
    amountLamports?: SortOrder
    createdAt?: SortOrder
  }

  export type LargeTransferSumOrderByAggregateInput = {
    id?: SortOrder
    transactionId?: SortOrder
    amountLamports?: SortOrder
  }

  export type MemoCountOrderByAggregateInput = {
    id?: SortOrder
    transactionId?: SortOrder
    signature?: SortOrder
    memo?: SortOrder
    programId?: SortOrder
    createdAt?: SortOrder
  }

  export type MemoAvgOrderByAggregateInput = {
    id?: SortOrder
    transactionId?: SortOrder
  }

  export type MemoMaxOrderByAggregateInput = {
    id?: SortOrder
    transactionId?: SortOrder
    signature?: SortOrder
    memo?: SortOrder
    programId?: SortOrder
    createdAt?: SortOrder
  }

  export type MemoMinOrderByAggregateInput = {
    id?: SortOrder
    transactionId?: SortOrder
    signature?: SortOrder
    memo?: SortOrder
    programId?: SortOrder
    createdAt?: SortOrder
  }

  export type MemoSumOrderByAggregateInput = {
    id?: SortOrder
    transactionId?: SortOrder
  }

  export type AccountSnapshotCountOrderByAggregateInput = {
    id?: SortOrder
    pubkey?: SortOrder
    owner?: SortOrder
    lamports?: SortOrder
    slotUpdated?: SortOrder
    transactionSig?: SortOrder
    createdAt?: SortOrder
  }

  export type AccountSnapshotAvgOrderByAggregateInput = {
    id?: SortOrder
    lamports?: SortOrder
    slotUpdated?: SortOrder
  }

  export type AccountSnapshotMaxOrderByAggregateInput = {
    id?: SortOrder
    pubkey?: SortOrder
    owner?: SortOrder
    lamports?: SortOrder
    slotUpdated?: SortOrder
    transactionSig?: SortOrder
    createdAt?: SortOrder
  }

  export type AccountSnapshotMinOrderByAggregateInput = {
    id?: SortOrder
    pubkey?: SortOrder
    owner?: SortOrder
    lamports?: SortOrder
    slotUpdated?: SortOrder
    transactionSig?: SortOrder
    createdAt?: SortOrder
  }

  export type AccountSnapshotSumOrderByAggregateInput = {
    id?: SortOrder
    lamports?: SortOrder
    slotUpdated?: SortOrder
  }

  export type FailedTransactionCountOrderByAggregateInput = {
    id?: SortOrder
    transactionId?: SortOrder
    signature?: SortOrder
    error?: SortOrder
    logs?: SortOrder
    createdAt?: SortOrder
  }

  export type FailedTransactionAvgOrderByAggregateInput = {
    id?: SortOrder
    transactionId?: SortOrder
  }

  export type FailedTransactionMaxOrderByAggregateInput = {
    id?: SortOrder
    transactionId?: SortOrder
    signature?: SortOrder
    error?: SortOrder
    createdAt?: SortOrder
  }

  export type FailedTransactionMinOrderByAggregateInput = {
    id?: SortOrder
    transactionId?: SortOrder
    signature?: SortOrder
    error?: SortOrder
    createdAt?: SortOrder
  }

  export type FailedTransactionSumOrderByAggregateInput = {
    id?: SortOrder
    transactionId?: SortOrder
  }

  export type LargeTransferCreateNestedManyWithoutTransactionInput = {
    create?: XOR<LargeTransferCreateWithoutTransactionInput, LargeTransferUncheckedCreateWithoutTransactionInput> | LargeTransferCreateWithoutTransactionInput[] | LargeTransferUncheckedCreateWithoutTransactionInput[]
    connectOrCreate?: LargeTransferCreateOrConnectWithoutTransactionInput | LargeTransferCreateOrConnectWithoutTransactionInput[]
    createMany?: LargeTransferCreateManyTransactionInputEnvelope
    connect?: LargeTransferWhereUniqueInput | LargeTransferWhereUniqueInput[]
  }

  export type MemoCreateNestedManyWithoutTransactionInput = {
    create?: XOR<MemoCreateWithoutTransactionInput, MemoUncheckedCreateWithoutTransactionInput> | MemoCreateWithoutTransactionInput[] | MemoUncheckedCreateWithoutTransactionInput[]
    connectOrCreate?: MemoCreateOrConnectWithoutTransactionInput | MemoCreateOrConnectWithoutTransactionInput[]
    createMany?: MemoCreateManyTransactionInputEnvelope
    connect?: MemoWhereUniqueInput | MemoWhereUniqueInput[]
  }

  export type FailedTransactionCreateNestedOneWithoutTransactionInput = {
    create?: XOR<FailedTransactionCreateWithoutTransactionInput, FailedTransactionUncheckedCreateWithoutTransactionInput>
    connectOrCreate?: FailedTransactionCreateOrConnectWithoutTransactionInput
    connect?: FailedTransactionWhereUniqueInput
  }

  export type LargeTransferUncheckedCreateNestedManyWithoutTransactionInput = {
    create?: XOR<LargeTransferCreateWithoutTransactionInput, LargeTransferUncheckedCreateWithoutTransactionInput> | LargeTransferCreateWithoutTransactionInput[] | LargeTransferUncheckedCreateWithoutTransactionInput[]
    connectOrCreate?: LargeTransferCreateOrConnectWithoutTransactionInput | LargeTransferCreateOrConnectWithoutTransactionInput[]
    createMany?: LargeTransferCreateManyTransactionInputEnvelope
    connect?: LargeTransferWhereUniqueInput | LargeTransferWhereUniqueInput[]
  }

  export type MemoUncheckedCreateNestedManyWithoutTransactionInput = {
    create?: XOR<MemoCreateWithoutTransactionInput, MemoUncheckedCreateWithoutTransactionInput> | MemoCreateWithoutTransactionInput[] | MemoUncheckedCreateWithoutTransactionInput[]
    connectOrCreate?: MemoCreateOrConnectWithoutTransactionInput | MemoCreateOrConnectWithoutTransactionInput[]
    createMany?: MemoCreateManyTransactionInputEnvelope
    connect?: MemoWhereUniqueInput | MemoWhereUniqueInput[]
  }

  export type FailedTransactionUncheckedCreateNestedOneWithoutTransactionInput = {
    create?: XOR<FailedTransactionCreateWithoutTransactionInput, FailedTransactionUncheckedCreateWithoutTransactionInput>
    connectOrCreate?: FailedTransactionCreateOrConnectWithoutTransactionInput
    connect?: FailedTransactionWhereUniqueInput
  }

  export type BigIntFieldUpdateOperationsInput = {
    set?: bigint | number
    increment?: bigint | number
    decrement?: bigint | number
    multiply?: bigint | number
    divide?: bigint | number
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type EnumTxStatusFieldUpdateOperationsInput = {
    set?: $Enums.TxStatus
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type NullableBigIntFieldUpdateOperationsInput = {
    set?: bigint | number | null
    increment?: bigint | number
    decrement?: bigint | number
    multiply?: bigint | number
    divide?: bigint | number
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type LargeTransferUpdateManyWithoutTransactionNestedInput = {
    create?: XOR<LargeTransferCreateWithoutTransactionInput, LargeTransferUncheckedCreateWithoutTransactionInput> | LargeTransferCreateWithoutTransactionInput[] | LargeTransferUncheckedCreateWithoutTransactionInput[]
    connectOrCreate?: LargeTransferCreateOrConnectWithoutTransactionInput | LargeTransferCreateOrConnectWithoutTransactionInput[]
    upsert?: LargeTransferUpsertWithWhereUniqueWithoutTransactionInput | LargeTransferUpsertWithWhereUniqueWithoutTransactionInput[]
    createMany?: LargeTransferCreateManyTransactionInputEnvelope
    set?: LargeTransferWhereUniqueInput | LargeTransferWhereUniqueInput[]
    disconnect?: LargeTransferWhereUniqueInput | LargeTransferWhereUniqueInput[]
    delete?: LargeTransferWhereUniqueInput | LargeTransferWhereUniqueInput[]
    connect?: LargeTransferWhereUniqueInput | LargeTransferWhereUniqueInput[]
    update?: LargeTransferUpdateWithWhereUniqueWithoutTransactionInput | LargeTransferUpdateWithWhereUniqueWithoutTransactionInput[]
    updateMany?: LargeTransferUpdateManyWithWhereWithoutTransactionInput | LargeTransferUpdateManyWithWhereWithoutTransactionInput[]
    deleteMany?: LargeTransferScalarWhereInput | LargeTransferScalarWhereInput[]
  }

  export type MemoUpdateManyWithoutTransactionNestedInput = {
    create?: XOR<MemoCreateWithoutTransactionInput, MemoUncheckedCreateWithoutTransactionInput> | MemoCreateWithoutTransactionInput[] | MemoUncheckedCreateWithoutTransactionInput[]
    connectOrCreate?: MemoCreateOrConnectWithoutTransactionInput | MemoCreateOrConnectWithoutTransactionInput[]
    upsert?: MemoUpsertWithWhereUniqueWithoutTransactionInput | MemoUpsertWithWhereUniqueWithoutTransactionInput[]
    createMany?: MemoCreateManyTransactionInputEnvelope
    set?: MemoWhereUniqueInput | MemoWhereUniqueInput[]
    disconnect?: MemoWhereUniqueInput | MemoWhereUniqueInput[]
    delete?: MemoWhereUniqueInput | MemoWhereUniqueInput[]
    connect?: MemoWhereUniqueInput | MemoWhereUniqueInput[]
    update?: MemoUpdateWithWhereUniqueWithoutTransactionInput | MemoUpdateWithWhereUniqueWithoutTransactionInput[]
    updateMany?: MemoUpdateManyWithWhereWithoutTransactionInput | MemoUpdateManyWithWhereWithoutTransactionInput[]
    deleteMany?: MemoScalarWhereInput | MemoScalarWhereInput[]
  }

  export type FailedTransactionUpdateOneWithoutTransactionNestedInput = {
    create?: XOR<FailedTransactionCreateWithoutTransactionInput, FailedTransactionUncheckedCreateWithoutTransactionInput>
    connectOrCreate?: FailedTransactionCreateOrConnectWithoutTransactionInput
    upsert?: FailedTransactionUpsertWithoutTransactionInput
    disconnect?: FailedTransactionWhereInput | boolean
    delete?: FailedTransactionWhereInput | boolean
    connect?: FailedTransactionWhereUniqueInput
    update?: XOR<XOR<FailedTransactionUpdateToOneWithWhereWithoutTransactionInput, FailedTransactionUpdateWithoutTransactionInput>, FailedTransactionUncheckedUpdateWithoutTransactionInput>
  }

  export type LargeTransferUncheckedUpdateManyWithoutTransactionNestedInput = {
    create?: XOR<LargeTransferCreateWithoutTransactionInput, LargeTransferUncheckedCreateWithoutTransactionInput> | LargeTransferCreateWithoutTransactionInput[] | LargeTransferUncheckedCreateWithoutTransactionInput[]
    connectOrCreate?: LargeTransferCreateOrConnectWithoutTransactionInput | LargeTransferCreateOrConnectWithoutTransactionInput[]
    upsert?: LargeTransferUpsertWithWhereUniqueWithoutTransactionInput | LargeTransferUpsertWithWhereUniqueWithoutTransactionInput[]
    createMany?: LargeTransferCreateManyTransactionInputEnvelope
    set?: LargeTransferWhereUniqueInput | LargeTransferWhereUniqueInput[]
    disconnect?: LargeTransferWhereUniqueInput | LargeTransferWhereUniqueInput[]
    delete?: LargeTransferWhereUniqueInput | LargeTransferWhereUniqueInput[]
    connect?: LargeTransferWhereUniqueInput | LargeTransferWhereUniqueInput[]
    update?: LargeTransferUpdateWithWhereUniqueWithoutTransactionInput | LargeTransferUpdateWithWhereUniqueWithoutTransactionInput[]
    updateMany?: LargeTransferUpdateManyWithWhereWithoutTransactionInput | LargeTransferUpdateManyWithWhereWithoutTransactionInput[]
    deleteMany?: LargeTransferScalarWhereInput | LargeTransferScalarWhereInput[]
  }

  export type MemoUncheckedUpdateManyWithoutTransactionNestedInput = {
    create?: XOR<MemoCreateWithoutTransactionInput, MemoUncheckedCreateWithoutTransactionInput> | MemoCreateWithoutTransactionInput[] | MemoUncheckedCreateWithoutTransactionInput[]
    connectOrCreate?: MemoCreateOrConnectWithoutTransactionInput | MemoCreateOrConnectWithoutTransactionInput[]
    upsert?: MemoUpsertWithWhereUniqueWithoutTransactionInput | MemoUpsertWithWhereUniqueWithoutTransactionInput[]
    createMany?: MemoCreateManyTransactionInputEnvelope
    set?: MemoWhereUniqueInput | MemoWhereUniqueInput[]
    disconnect?: MemoWhereUniqueInput | MemoWhereUniqueInput[]
    delete?: MemoWhereUniqueInput | MemoWhereUniqueInput[]
    connect?: MemoWhereUniqueInput | MemoWhereUniqueInput[]
    update?: MemoUpdateWithWhereUniqueWithoutTransactionInput | MemoUpdateWithWhereUniqueWithoutTransactionInput[]
    updateMany?: MemoUpdateManyWithWhereWithoutTransactionInput | MemoUpdateManyWithWhereWithoutTransactionInput[]
    deleteMany?: MemoScalarWhereInput | MemoScalarWhereInput[]
  }

  export type FailedTransactionUncheckedUpdateOneWithoutTransactionNestedInput = {
    create?: XOR<FailedTransactionCreateWithoutTransactionInput, FailedTransactionUncheckedCreateWithoutTransactionInput>
    connectOrCreate?: FailedTransactionCreateOrConnectWithoutTransactionInput
    upsert?: FailedTransactionUpsertWithoutTransactionInput
    disconnect?: FailedTransactionWhereInput | boolean
    delete?: FailedTransactionWhereInput | boolean
    connect?: FailedTransactionWhereUniqueInput
    update?: XOR<XOR<FailedTransactionUpdateToOneWithWhereWithoutTransactionInput, FailedTransactionUpdateWithoutTransactionInput>, FailedTransactionUncheckedUpdateWithoutTransactionInput>
  }

  export type TransactionCreateNestedOneWithoutLargeTransfersInput = {
    create?: XOR<TransactionCreateWithoutLargeTransfersInput, TransactionUncheckedCreateWithoutLargeTransfersInput>
    connectOrCreate?: TransactionCreateOrConnectWithoutLargeTransfersInput
    connect?: TransactionWhereUniqueInput
  }

  export type TransactionUpdateOneRequiredWithoutLargeTransfersNestedInput = {
    create?: XOR<TransactionCreateWithoutLargeTransfersInput, TransactionUncheckedCreateWithoutLargeTransfersInput>
    connectOrCreate?: TransactionCreateOrConnectWithoutLargeTransfersInput
    upsert?: TransactionUpsertWithoutLargeTransfersInput
    connect?: TransactionWhereUniqueInput
    update?: XOR<XOR<TransactionUpdateToOneWithWhereWithoutLargeTransfersInput, TransactionUpdateWithoutLargeTransfersInput>, TransactionUncheckedUpdateWithoutLargeTransfersInput>
  }

  export type TransactionCreateNestedOneWithoutMemosInput = {
    create?: XOR<TransactionCreateWithoutMemosInput, TransactionUncheckedCreateWithoutMemosInput>
    connectOrCreate?: TransactionCreateOrConnectWithoutMemosInput
    connect?: TransactionWhereUniqueInput
  }

  export type TransactionUpdateOneRequiredWithoutMemosNestedInput = {
    create?: XOR<TransactionCreateWithoutMemosInput, TransactionUncheckedCreateWithoutMemosInput>
    connectOrCreate?: TransactionCreateOrConnectWithoutMemosInput
    upsert?: TransactionUpsertWithoutMemosInput
    connect?: TransactionWhereUniqueInput
    update?: XOR<XOR<TransactionUpdateToOneWithWhereWithoutMemosInput, TransactionUpdateWithoutMemosInput>, TransactionUncheckedUpdateWithoutMemosInput>
  }

  export type TransactionCreateNestedOneWithoutFailureInput = {
    create?: XOR<TransactionCreateWithoutFailureInput, TransactionUncheckedCreateWithoutFailureInput>
    connectOrCreate?: TransactionCreateOrConnectWithoutFailureInput
    connect?: TransactionWhereUniqueInput
  }

  export type TransactionUpdateOneRequiredWithoutFailureNestedInput = {
    create?: XOR<TransactionCreateWithoutFailureInput, TransactionUncheckedCreateWithoutFailureInput>
    connectOrCreate?: TransactionCreateOrConnectWithoutFailureInput
    upsert?: TransactionUpsertWithoutFailureInput
    connect?: TransactionWhereUniqueInput
    update?: XOR<XOR<TransactionUpdateToOneWithWhereWithoutFailureInput, TransactionUpdateWithoutFailureInput>, TransactionUncheckedUpdateWithoutFailureInput>
  }

  export type NestedBigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntFilter<$PrismaModel> | bigint | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedEnumTxStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.TxStatus | EnumTxStatusFieldRefInput<$PrismaModel>
    in?: $Enums.TxStatus[] | ListEnumTxStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.TxStatus[] | ListEnumTxStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumTxStatusFilter<$PrismaModel> | $Enums.TxStatus
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedBigIntNullableFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel> | null
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel> | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableFilter<$PrismaModel> | bigint | number | null
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedBigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedBigIntFilter<$PrismaModel>
    _min?: NestedBigIntFilter<$PrismaModel>
    _max?: NestedBigIntFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedEnumTxStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TxStatus | EnumTxStatusFieldRefInput<$PrismaModel>
    in?: $Enums.TxStatus[] | ListEnumTxStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.TxStatus[] | ListEnumTxStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumTxStatusWithAggregatesFilter<$PrismaModel> | $Enums.TxStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTxStatusFilter<$PrismaModel>
    _max?: NestedEnumTxStatusFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedBigIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel> | null
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel> | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableWithAggregatesFilter<$PrismaModel> | bigint | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedBigIntNullableFilter<$PrismaModel>
    _min?: NestedBigIntNullableFilter<$PrismaModel>
    _max?: NestedBigIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type LargeTransferCreateWithoutTransactionInput = {
    id?: bigint | number
    signature: string
    fromAccount: string
    toAccount: string
    amountLamports: bigint | number
    createdAt?: Date | string
  }

  export type LargeTransferUncheckedCreateWithoutTransactionInput = {
    id?: bigint | number
    signature: string
    fromAccount: string
    toAccount: string
    amountLamports: bigint | number
    createdAt?: Date | string
  }

  export type LargeTransferCreateOrConnectWithoutTransactionInput = {
    where: LargeTransferWhereUniqueInput
    create: XOR<LargeTransferCreateWithoutTransactionInput, LargeTransferUncheckedCreateWithoutTransactionInput>
  }

  export type LargeTransferCreateManyTransactionInputEnvelope = {
    data: LargeTransferCreateManyTransactionInput | LargeTransferCreateManyTransactionInput[]
    skipDuplicates?: boolean
  }

  export type MemoCreateWithoutTransactionInput = {
    id?: bigint | number
    signature: string
    memo: string
    programId: string
    createdAt?: Date | string
  }

  export type MemoUncheckedCreateWithoutTransactionInput = {
    id?: bigint | number
    signature: string
    memo: string
    programId: string
    createdAt?: Date | string
  }

  export type MemoCreateOrConnectWithoutTransactionInput = {
    where: MemoWhereUniqueInput
    create: XOR<MemoCreateWithoutTransactionInput, MemoUncheckedCreateWithoutTransactionInput>
  }

  export type MemoCreateManyTransactionInputEnvelope = {
    data: MemoCreateManyTransactionInput | MemoCreateManyTransactionInput[]
    skipDuplicates?: boolean
  }

  export type FailedTransactionCreateWithoutTransactionInput = {
    id?: bigint | number
    signature: string
    error: string
    logs?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type FailedTransactionUncheckedCreateWithoutTransactionInput = {
    id?: bigint | number
    signature: string
    error: string
    logs?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type FailedTransactionCreateOrConnectWithoutTransactionInput = {
    where: FailedTransactionWhereUniqueInput
    create: XOR<FailedTransactionCreateWithoutTransactionInput, FailedTransactionUncheckedCreateWithoutTransactionInput>
  }

  export type LargeTransferUpsertWithWhereUniqueWithoutTransactionInput = {
    where: LargeTransferWhereUniqueInput
    update: XOR<LargeTransferUpdateWithoutTransactionInput, LargeTransferUncheckedUpdateWithoutTransactionInput>
    create: XOR<LargeTransferCreateWithoutTransactionInput, LargeTransferUncheckedCreateWithoutTransactionInput>
  }

  export type LargeTransferUpdateWithWhereUniqueWithoutTransactionInput = {
    where: LargeTransferWhereUniqueInput
    data: XOR<LargeTransferUpdateWithoutTransactionInput, LargeTransferUncheckedUpdateWithoutTransactionInput>
  }

  export type LargeTransferUpdateManyWithWhereWithoutTransactionInput = {
    where: LargeTransferScalarWhereInput
    data: XOR<LargeTransferUpdateManyMutationInput, LargeTransferUncheckedUpdateManyWithoutTransactionInput>
  }

  export type LargeTransferScalarWhereInput = {
    AND?: LargeTransferScalarWhereInput | LargeTransferScalarWhereInput[]
    OR?: LargeTransferScalarWhereInput[]
    NOT?: LargeTransferScalarWhereInput | LargeTransferScalarWhereInput[]
    id?: BigIntFilter<"LargeTransfer"> | bigint | number
    transactionId?: BigIntFilter<"LargeTransfer"> | bigint | number
    signature?: StringFilter<"LargeTransfer"> | string
    fromAccount?: StringFilter<"LargeTransfer"> | string
    toAccount?: StringFilter<"LargeTransfer"> | string
    amountLamports?: BigIntFilter<"LargeTransfer"> | bigint | number
    createdAt?: DateTimeFilter<"LargeTransfer"> | Date | string
  }

  export type MemoUpsertWithWhereUniqueWithoutTransactionInput = {
    where: MemoWhereUniqueInput
    update: XOR<MemoUpdateWithoutTransactionInput, MemoUncheckedUpdateWithoutTransactionInput>
    create: XOR<MemoCreateWithoutTransactionInput, MemoUncheckedCreateWithoutTransactionInput>
  }

  export type MemoUpdateWithWhereUniqueWithoutTransactionInput = {
    where: MemoWhereUniqueInput
    data: XOR<MemoUpdateWithoutTransactionInput, MemoUncheckedUpdateWithoutTransactionInput>
  }

  export type MemoUpdateManyWithWhereWithoutTransactionInput = {
    where: MemoScalarWhereInput
    data: XOR<MemoUpdateManyMutationInput, MemoUncheckedUpdateManyWithoutTransactionInput>
  }

  export type MemoScalarWhereInput = {
    AND?: MemoScalarWhereInput | MemoScalarWhereInput[]
    OR?: MemoScalarWhereInput[]
    NOT?: MemoScalarWhereInput | MemoScalarWhereInput[]
    id?: BigIntFilter<"Memo"> | bigint | number
    transactionId?: BigIntFilter<"Memo"> | bigint | number
    signature?: StringFilter<"Memo"> | string
    memo?: StringFilter<"Memo"> | string
    programId?: StringFilter<"Memo"> | string
    createdAt?: DateTimeFilter<"Memo"> | Date | string
  }

  export type FailedTransactionUpsertWithoutTransactionInput = {
    update: XOR<FailedTransactionUpdateWithoutTransactionInput, FailedTransactionUncheckedUpdateWithoutTransactionInput>
    create: XOR<FailedTransactionCreateWithoutTransactionInput, FailedTransactionUncheckedCreateWithoutTransactionInput>
    where?: FailedTransactionWhereInput
  }

  export type FailedTransactionUpdateToOneWithWhereWithoutTransactionInput = {
    where?: FailedTransactionWhereInput
    data: XOR<FailedTransactionUpdateWithoutTransactionInput, FailedTransactionUncheckedUpdateWithoutTransactionInput>
  }

  export type FailedTransactionUpdateWithoutTransactionInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    error?: StringFieldUpdateOperationsInput | string
    logs?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FailedTransactionUncheckedUpdateWithoutTransactionInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    error?: StringFieldUpdateOperationsInput | string
    logs?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionCreateWithoutLargeTransfersInput = {
    id?: bigint | number
    signature: string
    slot: bigint | number
    blockTime?: Date | string | null
    feeLamports: bigint | number
    status: $Enums.TxStatus
    error?: string | null
    computeUnits?: bigint | number | null
    numInstructions?: number | null
    preBalances?: NullableJsonNullValueInput | InputJsonValue
    postBalances?: NullableJsonNullValueInput | InputJsonValue
    accountKeys?: NullableJsonNullValueInput | InputJsonValue
    programIds?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    memos?: MemoCreateNestedManyWithoutTransactionInput
    failure?: FailedTransactionCreateNestedOneWithoutTransactionInput
  }

  export type TransactionUncheckedCreateWithoutLargeTransfersInput = {
    id?: bigint | number
    signature: string
    slot: bigint | number
    blockTime?: Date | string | null
    feeLamports: bigint | number
    status: $Enums.TxStatus
    error?: string | null
    computeUnits?: bigint | number | null
    numInstructions?: number | null
    preBalances?: NullableJsonNullValueInput | InputJsonValue
    postBalances?: NullableJsonNullValueInput | InputJsonValue
    accountKeys?: NullableJsonNullValueInput | InputJsonValue
    programIds?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    memos?: MemoUncheckedCreateNestedManyWithoutTransactionInput
    failure?: FailedTransactionUncheckedCreateNestedOneWithoutTransactionInput
  }

  export type TransactionCreateOrConnectWithoutLargeTransfersInput = {
    where: TransactionWhereUniqueInput
    create: XOR<TransactionCreateWithoutLargeTransfersInput, TransactionUncheckedCreateWithoutLargeTransfersInput>
  }

  export type TransactionUpsertWithoutLargeTransfersInput = {
    update: XOR<TransactionUpdateWithoutLargeTransfersInput, TransactionUncheckedUpdateWithoutLargeTransfersInput>
    create: XOR<TransactionCreateWithoutLargeTransfersInput, TransactionUncheckedCreateWithoutLargeTransfersInput>
    where?: TransactionWhereInput
  }

  export type TransactionUpdateToOneWithWhereWithoutLargeTransfersInput = {
    where?: TransactionWhereInput
    data: XOR<TransactionUpdateWithoutLargeTransfersInput, TransactionUncheckedUpdateWithoutLargeTransfersInput>
  }

  export type TransactionUpdateWithoutLargeTransfersInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    slot?: BigIntFieldUpdateOperationsInput | bigint | number
    blockTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    feeLamports?: BigIntFieldUpdateOperationsInput | bigint | number
    status?: EnumTxStatusFieldUpdateOperationsInput | $Enums.TxStatus
    error?: NullableStringFieldUpdateOperationsInput | string | null
    computeUnits?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    numInstructions?: NullableIntFieldUpdateOperationsInput | number | null
    preBalances?: NullableJsonNullValueInput | InputJsonValue
    postBalances?: NullableJsonNullValueInput | InputJsonValue
    accountKeys?: NullableJsonNullValueInput | InputJsonValue
    programIds?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    memos?: MemoUpdateManyWithoutTransactionNestedInput
    failure?: FailedTransactionUpdateOneWithoutTransactionNestedInput
  }

  export type TransactionUncheckedUpdateWithoutLargeTransfersInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    slot?: BigIntFieldUpdateOperationsInput | bigint | number
    blockTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    feeLamports?: BigIntFieldUpdateOperationsInput | bigint | number
    status?: EnumTxStatusFieldUpdateOperationsInput | $Enums.TxStatus
    error?: NullableStringFieldUpdateOperationsInput | string | null
    computeUnits?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    numInstructions?: NullableIntFieldUpdateOperationsInput | number | null
    preBalances?: NullableJsonNullValueInput | InputJsonValue
    postBalances?: NullableJsonNullValueInput | InputJsonValue
    accountKeys?: NullableJsonNullValueInput | InputJsonValue
    programIds?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    memos?: MemoUncheckedUpdateManyWithoutTransactionNestedInput
    failure?: FailedTransactionUncheckedUpdateOneWithoutTransactionNestedInput
  }

  export type TransactionCreateWithoutMemosInput = {
    id?: bigint | number
    signature: string
    slot: bigint | number
    blockTime?: Date | string | null
    feeLamports: bigint | number
    status: $Enums.TxStatus
    error?: string | null
    computeUnits?: bigint | number | null
    numInstructions?: number | null
    preBalances?: NullableJsonNullValueInput | InputJsonValue
    postBalances?: NullableJsonNullValueInput | InputJsonValue
    accountKeys?: NullableJsonNullValueInput | InputJsonValue
    programIds?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    largeTransfers?: LargeTransferCreateNestedManyWithoutTransactionInput
    failure?: FailedTransactionCreateNestedOneWithoutTransactionInput
  }

  export type TransactionUncheckedCreateWithoutMemosInput = {
    id?: bigint | number
    signature: string
    slot: bigint | number
    blockTime?: Date | string | null
    feeLamports: bigint | number
    status: $Enums.TxStatus
    error?: string | null
    computeUnits?: bigint | number | null
    numInstructions?: number | null
    preBalances?: NullableJsonNullValueInput | InputJsonValue
    postBalances?: NullableJsonNullValueInput | InputJsonValue
    accountKeys?: NullableJsonNullValueInput | InputJsonValue
    programIds?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    largeTransfers?: LargeTransferUncheckedCreateNestedManyWithoutTransactionInput
    failure?: FailedTransactionUncheckedCreateNestedOneWithoutTransactionInput
  }

  export type TransactionCreateOrConnectWithoutMemosInput = {
    where: TransactionWhereUniqueInput
    create: XOR<TransactionCreateWithoutMemosInput, TransactionUncheckedCreateWithoutMemosInput>
  }

  export type TransactionUpsertWithoutMemosInput = {
    update: XOR<TransactionUpdateWithoutMemosInput, TransactionUncheckedUpdateWithoutMemosInput>
    create: XOR<TransactionCreateWithoutMemosInput, TransactionUncheckedCreateWithoutMemosInput>
    where?: TransactionWhereInput
  }

  export type TransactionUpdateToOneWithWhereWithoutMemosInput = {
    where?: TransactionWhereInput
    data: XOR<TransactionUpdateWithoutMemosInput, TransactionUncheckedUpdateWithoutMemosInput>
  }

  export type TransactionUpdateWithoutMemosInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    slot?: BigIntFieldUpdateOperationsInput | bigint | number
    blockTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    feeLamports?: BigIntFieldUpdateOperationsInput | bigint | number
    status?: EnumTxStatusFieldUpdateOperationsInput | $Enums.TxStatus
    error?: NullableStringFieldUpdateOperationsInput | string | null
    computeUnits?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    numInstructions?: NullableIntFieldUpdateOperationsInput | number | null
    preBalances?: NullableJsonNullValueInput | InputJsonValue
    postBalances?: NullableJsonNullValueInput | InputJsonValue
    accountKeys?: NullableJsonNullValueInput | InputJsonValue
    programIds?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    largeTransfers?: LargeTransferUpdateManyWithoutTransactionNestedInput
    failure?: FailedTransactionUpdateOneWithoutTransactionNestedInput
  }

  export type TransactionUncheckedUpdateWithoutMemosInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    slot?: BigIntFieldUpdateOperationsInput | bigint | number
    blockTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    feeLamports?: BigIntFieldUpdateOperationsInput | bigint | number
    status?: EnumTxStatusFieldUpdateOperationsInput | $Enums.TxStatus
    error?: NullableStringFieldUpdateOperationsInput | string | null
    computeUnits?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    numInstructions?: NullableIntFieldUpdateOperationsInput | number | null
    preBalances?: NullableJsonNullValueInput | InputJsonValue
    postBalances?: NullableJsonNullValueInput | InputJsonValue
    accountKeys?: NullableJsonNullValueInput | InputJsonValue
    programIds?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    largeTransfers?: LargeTransferUncheckedUpdateManyWithoutTransactionNestedInput
    failure?: FailedTransactionUncheckedUpdateOneWithoutTransactionNestedInput
  }

  export type TransactionCreateWithoutFailureInput = {
    id?: bigint | number
    signature: string
    slot: bigint | number
    blockTime?: Date | string | null
    feeLamports: bigint | number
    status: $Enums.TxStatus
    error?: string | null
    computeUnits?: bigint | number | null
    numInstructions?: number | null
    preBalances?: NullableJsonNullValueInput | InputJsonValue
    postBalances?: NullableJsonNullValueInput | InputJsonValue
    accountKeys?: NullableJsonNullValueInput | InputJsonValue
    programIds?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    largeTransfers?: LargeTransferCreateNestedManyWithoutTransactionInput
    memos?: MemoCreateNestedManyWithoutTransactionInput
  }

  export type TransactionUncheckedCreateWithoutFailureInput = {
    id?: bigint | number
    signature: string
    slot: bigint | number
    blockTime?: Date | string | null
    feeLamports: bigint | number
    status: $Enums.TxStatus
    error?: string | null
    computeUnits?: bigint | number | null
    numInstructions?: number | null
    preBalances?: NullableJsonNullValueInput | InputJsonValue
    postBalances?: NullableJsonNullValueInput | InputJsonValue
    accountKeys?: NullableJsonNullValueInput | InputJsonValue
    programIds?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    largeTransfers?: LargeTransferUncheckedCreateNestedManyWithoutTransactionInput
    memos?: MemoUncheckedCreateNestedManyWithoutTransactionInput
  }

  export type TransactionCreateOrConnectWithoutFailureInput = {
    where: TransactionWhereUniqueInput
    create: XOR<TransactionCreateWithoutFailureInput, TransactionUncheckedCreateWithoutFailureInput>
  }

  export type TransactionUpsertWithoutFailureInput = {
    update: XOR<TransactionUpdateWithoutFailureInput, TransactionUncheckedUpdateWithoutFailureInput>
    create: XOR<TransactionCreateWithoutFailureInput, TransactionUncheckedCreateWithoutFailureInput>
    where?: TransactionWhereInput
  }

  export type TransactionUpdateToOneWithWhereWithoutFailureInput = {
    where?: TransactionWhereInput
    data: XOR<TransactionUpdateWithoutFailureInput, TransactionUncheckedUpdateWithoutFailureInput>
  }

  export type TransactionUpdateWithoutFailureInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    slot?: BigIntFieldUpdateOperationsInput | bigint | number
    blockTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    feeLamports?: BigIntFieldUpdateOperationsInput | bigint | number
    status?: EnumTxStatusFieldUpdateOperationsInput | $Enums.TxStatus
    error?: NullableStringFieldUpdateOperationsInput | string | null
    computeUnits?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    numInstructions?: NullableIntFieldUpdateOperationsInput | number | null
    preBalances?: NullableJsonNullValueInput | InputJsonValue
    postBalances?: NullableJsonNullValueInput | InputJsonValue
    accountKeys?: NullableJsonNullValueInput | InputJsonValue
    programIds?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    largeTransfers?: LargeTransferUpdateManyWithoutTransactionNestedInput
    memos?: MemoUpdateManyWithoutTransactionNestedInput
  }

  export type TransactionUncheckedUpdateWithoutFailureInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    slot?: BigIntFieldUpdateOperationsInput | bigint | number
    blockTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    feeLamports?: BigIntFieldUpdateOperationsInput | bigint | number
    status?: EnumTxStatusFieldUpdateOperationsInput | $Enums.TxStatus
    error?: NullableStringFieldUpdateOperationsInput | string | null
    computeUnits?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    numInstructions?: NullableIntFieldUpdateOperationsInput | number | null
    preBalances?: NullableJsonNullValueInput | InputJsonValue
    postBalances?: NullableJsonNullValueInput | InputJsonValue
    accountKeys?: NullableJsonNullValueInput | InputJsonValue
    programIds?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    largeTransfers?: LargeTransferUncheckedUpdateManyWithoutTransactionNestedInput
    memos?: MemoUncheckedUpdateManyWithoutTransactionNestedInput
  }

  export type LargeTransferCreateManyTransactionInput = {
    id?: bigint | number
    signature: string
    fromAccount: string
    toAccount: string
    amountLamports: bigint | number
    createdAt?: Date | string
  }

  export type MemoCreateManyTransactionInput = {
    id?: bigint | number
    signature: string
    memo: string
    programId: string
    createdAt?: Date | string
  }

  export type LargeTransferUpdateWithoutTransactionInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    fromAccount?: StringFieldUpdateOperationsInput | string
    toAccount?: StringFieldUpdateOperationsInput | string
    amountLamports?: BigIntFieldUpdateOperationsInput | bigint | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LargeTransferUncheckedUpdateWithoutTransactionInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    fromAccount?: StringFieldUpdateOperationsInput | string
    toAccount?: StringFieldUpdateOperationsInput | string
    amountLamports?: BigIntFieldUpdateOperationsInput | bigint | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LargeTransferUncheckedUpdateManyWithoutTransactionInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    fromAccount?: StringFieldUpdateOperationsInput | string
    toAccount?: StringFieldUpdateOperationsInput | string
    amountLamports?: BigIntFieldUpdateOperationsInput | bigint | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MemoUpdateWithoutTransactionInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    memo?: StringFieldUpdateOperationsInput | string
    programId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MemoUncheckedUpdateWithoutTransactionInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    memo?: StringFieldUpdateOperationsInput | string
    programId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MemoUncheckedUpdateManyWithoutTransactionInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    memo?: StringFieldUpdateOperationsInput | string
    programId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}