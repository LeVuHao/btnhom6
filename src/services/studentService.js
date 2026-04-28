const Student = require('../models/Student');

class StudentService {
  async createStudent(data) {
    const student = new Student(data);
    return await student.save();
  }

  async getStudents({ page = 1, limit = 10, major } = {}) {
    const filter = { isActive: true };
    if (major) filter.major = major;

    const skip = (page - 1) * limit;
    const [students, total] = await Promise.all([
      Student.find(filter).skip(skip).limit(Number(limit)).sort({ createdAt: -1 }),
      Student.countDocuments(filter),
    ]);

    return {
      students,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getStudentById(id) {
    return await Student.findOne({ _id: id, isActive: true });
  }

  async updateStudent(id, data) {
    return await Student.findOneAndUpdate(
      { _id: id, isActive: true },
      data,
      { new: true, runValidators: true }
    );
  }

  async deleteStudent(id) {
    return await Student.findOneAndUpdate(
      { _id: id, isActive: true },
      { isActive: false },
      { new: true }
    );
  }

  async updateScore(id, score) {
    return await Student.findOneAndUpdate(
      { _id: id, isActive: true },
      { $set: { score } },
      { new: true, runValidators: true }
    );
  }

  async getTopStudents(limit = 5) {
    return await Student.find({ isActive: true })
      .sort({ score: -1 })
      .limit(Number(limit));
  }

  async getAverageScore() {
    const result = await Student.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: null, avgScore: { $avg: '$score' }, count: { $sum: 1 } } },
    ]);
    return result[0] || { avgScore: 0, count: 0 };
  }

  async searchStudents(keyword) {
    return await Student.find({
      isActive: true,
      name: { $regex: keyword, $options: 'i' },
    });
  }
}

module.exports = new StudentService();
