"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.RedisAdapter = void 0;
exports.createAdapter = createAdapter;
const types = __importStar(require("../types.js"));
const inflector_js_1 = require("../util/inflector.js");
const base_js_1 = require("./base.js");
let redis;
const module_promise = Promise.resolve().then(() => __importStar(require('redis'))).then((m) => {
    redis = m;
})
    .catch(() => {
    //
});
// Adapter for Redis
// @namespace adapter
class RedisAdapter extends base_js_1.AdapterBase {
    // Creates a Redis adapter
    /** @internal */
    constructor(connection) {
        super();
        /** @internal */
        this.support_upsert = false;
        /** @internal */
        this.key_type = types.Integer;
        this._connection = connection;
    }
    /** @internal */
    async drop(model_name) {
        await this.delete(model_name, [], { orders: [] });
    }
    /** @internal */
    valueToDB(value, column, property) {
        if (value == null) {
            return;
        }
        switch (property.type_class) {
            case types.Number:
            case types.Integer:
                return value.toString();
            case types.Date:
                return new Date(value).getTime().toString();
            case types.Boolean:
                if (value) {
                    return '1';
                }
                else {
                    return '0';
                }
                break;
            case types.Object:
                return JSON.stringify(value);
            default:
                return value;
        }
    }
    /** @internal */
    async create(model_name, data, options) {
        data.$_$ = ''; // ensure that there is one argument(one field) at least
        let id;
        try {
            if (options.use_id_in_data) {
                id = data.id;
            }
            else {
                id = await this._client.incr(`${(0, inflector_js_1.tableize)(model_name)}:_lastid`);
            }
        }
        catch (error) {
            throw RedisAdapter.wrapError('unknown error', error);
        }
        try {
            await this._client.hSet(`${(0, inflector_js_1.tableize)(model_name)}:${id}`, data);
        }
        catch (error) {
            throw RedisAdapter.wrapError('unknown error', error);
        }
        return id;
    }
    /** @internal */
    async createBulk(model_name, data, options) {
        return await this._createBulkDefault(model_name, data, options);
    }
    /** @internal */
    async update(model_name, data, options) {
        const key = `${(0, inflector_js_1.tableize)(model_name)}:${data.id}`;
        delete data.id;
        data.$_$ = ''; // ensure that there is one argument(one field) at least
        let exists;
        try {
            exists = await this._client.exists(key);
        }
        catch (error) {
            throw RedisAdapter.wrapError('unknown error', error);
        }
        if (!exists) {
            return;
        }
        try {
            await this._client.del(key);
        }
        catch (error) {
            throw RedisAdapter.wrapError('unknown error', error);
        }
        try {
            await this._client.hSet(key, data);
        }
        catch (error) {
            throw RedisAdapter.wrapError('unknown error', error);
        }
    }
    /** @internal */
    async updatePartial(model_name, data, conditions, options) {
        const fields_to_del = Object.keys(data).filter((key) => data[key] == null);
        fields_to_del.forEach((key) => {
            return delete data[key];
        });
        fields_to_del.push('$_$'); // ensure that there is one argument at least
        const table = (0, inflector_js_1.tableize)(model_name);
        data.$_$ = ''; // ensure that there is one argument(one field) at least
        const keys = await this._getKeys(table, conditions);
        for (const key of keys) {
            try {
                await this._client.hDel(key, fields_to_del);
            }
            catch (error) {
                throw RedisAdapter.wrapError('unknown error', error);
            }
            try {
                await this._client.hSet(key, data);
            }
            catch (error) {
                throw RedisAdapter.wrapError('unknown error', error);
            }
        }
        return keys.length;
    }
    /** @internal */
    async upsert(model_name, data, conditions, options) {
        return Promise.reject(new Error('not implemented'));
    }
    /** @internal */
    async findById(model_name, id, options) {
        let result;
        try {
            const key = `${(0, inflector_js_1.tableize)(model_name)}:${id}`;
            if (await this._client.exists(key)) {
                result = await this._client.hGetAll(key);
            }
        }
        catch (error) {
            throw RedisAdapter.wrapError('unknown error', error);
        }
        if (result) {
            result.id = id;
            return this._convertToModelInstance(model_name, result, options);
        }
        else {
            throw new Error('not found');
        }
    }
    /** @internal */
    async find(model_name, conditions, options) {
        const table = (0, inflector_js_1.tableize)(model_name);
        const keys = await this._getKeys(table, conditions);
        let records = await Promise.all(keys.map(async (key) => {
            const result = (await this._client.exists(key)) ? await this._client.hGetAll(key) : undefined;
            if (result) {
                result.id = Number(key.substr(table.length + 1));
            }
            return result;
        }));
        records = records.filter((record) => record != null);
        return records.map((record) => {
            return this._convertToModelInstance(model_name, record, options);
        });
    }
    /** @internal */
    stream(model_name, conditions, options) {
        throw new Error('not implemented');
    }
    /** @internal */
    async count(model_name, conditions, options) {
        return Promise.reject(new Error('not implemented'));
    }
    /** @internal */
    async delete(model_name, conditions, options) {
        const keys = await this._getKeys((0, inflector_js_1.tableize)(model_name), conditions);
        if (keys.length === 0) {
            return 0;
        }
        let count;
        try {
            count = await this._client.del(keys);
        }
        catch (error) {
            throw RedisAdapter.wrapError('unknown error', error);
        }
        return count;
    }
    /** @internal */
    close() {
        this._client?.close().catch(() => {
            //
        });
        this._client = undefined;
    }
    /**
     * Connects to the database
     * @internal
     */
    async connect(settings) {
        await module_promise;
        if (!redis) {
            console.log('Install redis module to use this adapter');
            process.exit(1);
        }
        this._client = redis
            .createClient({
            // RESP3 (the node-redis default) needs Redis 6+; cormo needs nothing from it
            RESP: 2,
            socket: { host: settings.host || '127.0.0.1', port: settings.port || 6379 },
            database: Number(settings.database || 0),
        })
            .on('error', () => {
            // node-redis reconnects by itself; without a listener, an error event would crash the process
        });
        await this._client.connect();
    }
    /** @internal */
    valueToModel(value, property, query_record_id_as_string) {
        switch (property.type_class) {
            case types.Number:
            case types.Integer:
                return Number(value);
            case types.Date:
                return new Date(Number(value));
            case types.Boolean:
                return value !== '0';
            case types.Object:
                return JSON.parse(value);
            default:
                if (property.record_id && query_record_id_as_string) {
                    return String(value);
                }
                return value;
        }
    }
    /** @internal */
    async _getKeys(table, conditions) {
        if (Array.isArray(conditions)) {
            if (conditions.length === 0) {
                return await this._client.keys(`${table}:*`);
            }
            const all_keys = [];
            await Promise.all(conditions.map(async (condition) => {
                const keys = await this._getKeys(table, condition);
                [].push.apply(all_keys, keys);
            }));
            return all_keys;
        }
        else if (typeof conditions === 'object' && conditions.id) {
            if (conditions.id.$in) {
                return conditions.id.$in.map((id) => `${table}:${id}`);
            }
            else {
                return [`${table}:${conditions.id}`];
            }
        }
        return [];
    }
}
exports.RedisAdapter = RedisAdapter;
function createAdapter(connection) {
    return new RedisAdapter(connection);
}
