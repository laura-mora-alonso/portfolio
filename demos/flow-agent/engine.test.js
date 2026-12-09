import test from 'node:test';import assert from 'node:assert/strict';import {createRequest,decide,classify,execute} from './engine.js';
const make=(subject,body,suggestion=null)=>createRequest({subject,body},{id:"test",at:"2026-12-09",suggestion});
test('support creates local draft and audit',()=>{const r=make("VPN","VPN no funciona");assert.equal(r.status,"completed");assert.equal(r.output.simulated,true);assert.equal(r.events.length,5)});
test('purchase waits for approval',()=>{const r=make("Compra","Compra de monitor por 320 EUR");assert.equal(r.status,"pending");assert.equal(r.output,undefined);assert.throws(()=>execute(r));const done=decide(r,"approve");assert.equal(done.status,"completed");assert.equal(done.events.at(-2).type,"approved")});
test('reject never executes; double action fails',()=>{const r=decide(make("Acceso","Solicito acceso a CRM"),"reject");assert.equal(r.status,"rejected");assert.equal(r.output,undefined);assert.throws(()=>decide(r,"approve"))});
test('model cannot bypass approval, unknown routed manually',()=>{const r=make("Compra","Compra de equipo","support");assert.equal(r.status,"pending");assert.equal(make("Otros","Texto sin datos claros").plan.route,"Manual review");assert.equal(classify("Acceso y compra","Solicito acceso y compra"),"unknown")});
test('invalid input rejected',()=>assert.throws(()=>make("a","b")));
