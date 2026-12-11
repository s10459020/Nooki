import test from 'node:test';
import assert from 'node:assert/strict';
import { parseAction, safeNetwork, actions } from './local.mjs';
test('only explicit local operations', () => { for (const a of actions) assert.equal(parseAction([a]), a); for (const a of [[],['deploy'],['db','push'],['start','--linked'],['stop','--all']]) assert.throws(() => parseAction(a)); });
test('reject missing or unsafe network binding', () => { for(const a of [[],null,[{Driver:'bridge',Options:{}}],[{Driver:'bridge',Options:{'com.docker.network.bridge.host_binding_ipv4':'0.0.0.0'}}],[{Driver:'host',Options:{'com.docker.network.bridge.host_binding_ipv4':'127.0.0.1'}}]]) assert.equal(safeNetwork(a), false); });
test('accept explicit loopback bridge only', () => assert.equal(safeNetwork([{Driver:'bridge',Options:{'com.docker.network.bridge.host_binding_ipv4':'127.0.0.1'}}]),true));
