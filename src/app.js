import express from 'express';
import {add, multiply, divide} from './math.js';

export function createApp() {
        const app = express();

        app.get('/healthz', (_req, res) => {
             res.json({ status: 'ok' });
        });

        app.get('/version', (_req, res) => {
              res.json({ version: process.env.APP_VERSION ?? 'dev' });
        });

        app.get('/add', (req, res) => {
                const a = Number(req.query.a);
                const b = Number(req.query.b);
                if(Number.isNaN(a) || Number.isNaN(b)) {
                        return res.status(400).json({error: 'a and b must be numbers'});
                }
                res.json({ result: add(a, b) });
        });

        app.get('multiply', (req, res) => {
                const {a, b} = req.query;
                if(Number.isNaN(a) || Number.isNaN(b)) {
                        return res.status(400).json({error: 'a and b must be numbers'});
                }
                res.json({result: multiply(a, b)});
        });

        app.get('/divide', (req, res) => {
                try {
                        res.json({result: divide(Number(req.query.a), Number(req.query.b))});
                } catch(err) {
                        res.status(400).json({error: err.message});
                }
        });

        return app;
}
