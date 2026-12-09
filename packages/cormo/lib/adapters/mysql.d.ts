import tls from 'tls';
import { Connection } from '../connection/index.js';
import { Transaction } from '../transaction.js';
import { SQLAdapterBase } from './sql_base.js';
export interface AdapterSettingsMySQL {
    host?: string;
    port?: number;
    user?: string | Promise<string>;
    password?: string | Promise<string>;
    database: string;
    charset?: string;
    collation?: string;
    pool_size?: number;
    pool_max_idle?: number;
    pool_idle_timeout?: number;
    query_timeout?: number;
    max_lifetime?: number;
    replication?: {
        use_master_for_read?: boolean;
        read_replicas: Array<{
            host?: string;
            port?: number;
            user?: string | Promise<string>;
            password?: string | Promise<string>;
            pool_size?: number;
            pool_max_idle?: number;
            pool_idle_timeout?: number;
        }>;
    };
    ssl?: string | (tls.SecureContextOptions & {
        rejectUnauthorized?: boolean;
    });
    authPlugins?: {
        [plugin: string]: ({ connection, command }: {
            connection: any;
            command: any;
        }) => (data: any) => Buffer;
    };
    /**
     * Lets mysql2 ask the server for its RSA public key to send the password
     * (`caching_sha2_password` / `sha256_password`) over a connection without TLS.
     * mysql2 3.26+ disables this by default. Prefer `ssl` or `serverPublicKey`.
     */
    allowPublicKeyRetrieval?: boolean;
    /**
     * The server's trusted RSA public key (PEM), used to send the password over a connection without TLS.
     */
    serverPublicKey?: string;
    reconnect_if_read_only?: boolean;
    hide_unknown_error?: boolean;
}
export declare class MySQLAdapter extends SQLAdapterBase {
    /**
     * Exposes mysql module's query method
     */
    query(text: string, values?: any[], options?: {
        transaction?: Transaction;
        node?: 'master' | 'read';
    }): Promise<any>;
    /**
     * Remove all unused connections from pool.
     */
    emptyFreeConnections(): void;
    getRunningQueries(): string[];
    getPoolStatus(): {
        used: number;
        queued: number;
    };
}
export declare function createAdapter(connection: Connection): MySQLAdapter;
