import { Request, Response, NextFunction } from "express";
import * as wheelService from "./wheel.service";

const INITIAL_BALANCE = 2000;
const SPIN_COST = 100;

export const spin = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (typeof req.session.balance === 'undefined') {
      req.session.balance = INITIAL_BALANCE;
    }

    if (req.session.balance < SPIN_COST) {
      return res.status(403).json({
        error: 'Insufficient balance',
        balance: req.session.balance,
        required: SPIN_COST
      });
    }

    req.session.balance -= SPIN_COST;

    const result = await wheelService.spinWheel();
    
    req.session.balance += result.prize;

    res.json({
      ...result,
      balance: req.session.balance
    });
  } catch (err) {
    next(err);
  }
};

export const getAllSegments = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    if (typeof req.session.balance === 'undefined') {
      req.session.balance = INITIAL_BALANCE;
    }

    const segments = await wheelService.getSegments();
    
    res.json({
      segments,
      balance: req.session.balance
    });
  } catch (err) {
    next(err);
  }
};

export const getBalance = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    if (typeof req.session.balance === 'undefined') {
      req.session.balance = INITIAL_BALANCE;
    }

    res.json({
      balance: req.session.balance
    });
  } catch (err) {
    next(err);
  }
};