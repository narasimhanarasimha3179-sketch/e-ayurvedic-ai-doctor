"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.PrakritiController = void 0;
var _store = require("../services/store.service");
var _shared = require("../../../../packages/shared");
var _audit = require("../utils/audit");
class PrakritiController {
  static async getQuestions(req, res) {
    res.status(200).json({
      success: true,
      data: _shared.PRAKRITI_QUESTIONS,
      timestamp: new Date().toISOString()
    });
  }
  static async calculate(req, res) {
    const userId = req.user?.userId;
    const {
      answers
    } = req.body;
    if (!Array.isArray(answers) || answers.length === 0) {
      res.status(400).json({
        success: false,
        message: 'Answers array is required',
        timestamp: new Date().toISOString()
      });
      return;
    }
    try {
      const result = (0, _shared.calculatePrakriti)(answers);
      let savedRecord = null;
      if (userId) {
        savedRecord = await _store.dbStore.prakritiAssessments.create({
          userId,
          answers,
          ...result,
          assessedAt: new Date().toISOString()
        });

        // Update patient profile prakriti summary
        const profile = await _store.dbStore.patientProfiles.findOne({
          userId
        });
        if (profile) {
          await _store.dbStore.patientProfiles.findByIdAndUpdate(profile._id, {
            prakritiResult: {
              primaryDosha: result.primaryDosha,
              secondaryDosha: result.secondaryDosha,
              vataScore: result.vataPercentage,
              pittaScore: result.pittaPercentage,
              kaphaScore: result.kaphaPercentage,
              assessedAt: new Date().toISOString()
            }
          });
        }
        await (0, _audit.logAuditEvent)(req, 'PRAKRITI_ASSESSMENT', 'PrakritiAssessment', savedRecord._id);
      }
      res.status(200).json({
        success: true,
        message: 'Prakriti assessment evaluated successfully',
        data: {
          result,
          recordId: savedRecord?._id
        },
        timestamp: new Date().toISOString()
      });
    } catch (err) {
      res.status(400).json({
        success: false,
        message: err.message,
        timestamp: new Date().toISOString()
      });
    }
  }
  static async getHistory(req, res) {
    const userId = req.user?.userId;
    const history = await _store.dbStore.prakritiAssessments.find({
      userId
    });
    res.status(200).json({
      success: true,
      data: history,
      timestamp: new Date().toISOString()
    });
  }
}
exports.PrakritiController = PrakritiController;