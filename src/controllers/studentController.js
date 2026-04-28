const studentService = require('../services/studentService');

class StudentController {
  async createStudent(req, res, next) {
    try {
      const student = await studentService.createStudent(req.body);
      res.status(201).json({ success: true, data: student });
    } catch (err) {
      next(err);
    }
  }

  async getStudents(req, res, next) {
    try {
      const { page, limit, major } = req.query;
      const result = await studentService.getStudents({ page, limit, major });
      res.json({ success: true, ...result });
    } catch (err) {
      next(err);
    }
  }

  async getStudentById(req, res, next) {
    try {
      const student = await studentService.getStudentById(req.params.id);
      if (!student) return res.status(404).json({ success: false, message: 'Không tìm thấy sinh viên' });
      res.json({ success: true, data: student });
    } catch (err) {
      next(err);
    }
  }

  async updateStudent(req, res, next) {
    try {
      const student = await studentService.updateStudent(req.params.id, req.body);
      if (!student) return res.status(404).json({ success: false, message: 'Không tìm thấy sinh viên' });
      res.json({ success: true, data: student });
    } catch (err) {
      next(err);
    }
  }

  async deleteStudent(req, res, next) {
    try {
      const student = await studentService.deleteStudent(req.params.id);
      if (!student) return res.status(404).json({ success: false, message: 'Không tìm thấy sinh viên' });
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }

  async updateScore(req, res, next) {
    try {
      const { score } = req.body;
      if (score === undefined || score === null) {
        return res.status(400).json({ success: false, message: 'score là bắt buộc' });
      }
      if (typeof score !== 'number' || score < 0 || score > 100) {
        return res.status(400).json({ success: false, message: 'score phải là số trong khoảng 0 - 100' });
      }
      const student = await studentService.updateScore(req.params.id, score);
      if (!student) return res.status(404).json({ success: false, message: 'Không tìm thấy sinh viên' });
      res.json({ success: true, data: student });
    } catch (err) {
      next(err);
    }
  }

  async getTopStudents(req, res, next) {
    try {
      const { limit = 5 } = req.query;
      const students = await studentService.getTopStudents(limit);
      res.json({ success: true, data: students });
    } catch (err) {
      next(err);
    }
  }

  async getAverageScore(req, res, next) {
    try {
      const stats = await studentService.getAverageScore();
      res.json({ success: true, data: stats });
    } catch (err) {
      next(err);
    }
  }

  async searchStudents(req, res, next) {
    try {
      const { q } = req.query;
      if (!q) return res.status(400).json({ success: false, message: 'Thiếu từ khóa tìm kiếm (q)' });
      const students = await studentService.searchStudents(q);
      res.json({ success: true, data: students });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new StudentController();
