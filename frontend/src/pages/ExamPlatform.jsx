
import { useState } from "react";
import {
  ClipboardCheck,
  GraduationCap,
  PlayCircle,
  CheckCircle,
  LoaderCircle,
  Download
} from "lucide-react";

function ExamPlatform({ courses = [] }) {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const watchedCourses = JSON.parse(
    localStorage.getItem("mlp-video-watched-courses") || "[]"
  );

  const submittedCertificates = JSON.parse(
    localStorage.getItem("mlp-submitted-certificates") || "[]"
  );

  const eligibleCourses = courses.filter(
    (course) =>
      watchedCourses.includes(course.id) &&
      !submittedCertificates.includes(course.id)
  );

  const startExam = async (course) => {
    setSelectedCourse(course);
    setQuestions([]);
    setAnswers({});
    setResult(null);
    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/ai/generate-exam",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            course_title: course.title,
            course_description: course.description
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Unable to generate the exam.");
      }

      if (!Array.isArray(data.questions) || data.questions.length !== 20) {
        throw new Error("The exam must contain exactly 20 questions.");
      }

      setQuestions(data.questions);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const submitExam = () => {
    if (Object.keys(answers).length !== questions.length) {
      setError("Please answer all 20 questions before submitting.");
      return;
    }

    let score = 0;

    questions.forEach((question, index) => {
      if (answers[index] === question.correct_answer) {
        score++;
      }
    });

    const percentage = (score / questions.length) * 100;
    const passed = percentage >= 70;

    const examResult = {
      courseId: selectedCourse.id,
      courseTitle: selectedCourse.title,
      score,
      total: questions.length,
      percentage,
      passed,
      passedAt: new Date().toISOString()
    };

    setResult(examResult);
    setError("");

    if (passed) {
      const earnedCertificates = JSON.parse(
        localStorage.getItem("mlp-earned-certificates") || "[]"
      );

      const updatedCertificates = [
        ...earnedCertificates.filter(
          (item) => item.courseId !== selectedCourse.id
        ),
        examResult
      ];

      localStorage.setItem(
        "mlp-earned-certificates",
        JSON.stringify(updatedCertificates)
      );
    }
  };

  // Generate and print the certificate as PDF
  const downloadCertificate = () => {
    if (!result || !result.passed) return;

    const certificateWindow = window.open("", "_blank");

    if (!certificateWindow) {
      setError("Please allow pop-ups in your browser to download the certificate.");
      return;
    }

    const escapeHTML = (value) =>
      String(value).replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      })[character]);

    const courseTitle = escapeHTML(result.courseTitle);
    const date = new Date(result.passedAt).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });

    certificateWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Course Completion Certificate</title>
        <style>
          * {
            box-sizing: border-box;
          }

          body {
            margin: 0;
            padding: 30px;
            font-family: Georgia, serif;
            background: #f1f5f9;
          }

          .certificate {
            max-width: 1000px;
            min-height: 680px;
            margin: 20px auto;
            padding: 55px;
            text-align: center;
            background: white;
            border: 12px double #2563eb;
            outline: 3px solid #dbeafe;
            outline-offset: -22px;
          }

          .logo {
            color: #2563eb;
            font-family: Arial, sans-serif;
            font-size: 19px;
            font-weight: bold;
            letter-spacing: 4px;
          }

          h1 {
            color: #1e3a8a;
            font-size: 44px;
            margin: 35px 0 10px;
          }

          .subtitle {
            color: #64748b;
            font-size: 18px;
            letter-spacing: 3px;
          }

          .name {
            font-size: 30px;
            color: #1e293b;
            margin: 35px 0;
            border-bottom: 2px solid #94a3b8;
            display: inline-block;
            padding: 0 40px 12px;
          }

          .course {
            color: #2563eb;
            font-size: 30px;
            font-weight: bold;
            margin: 25px;
          }

          .details {
            font-size: 17px;
            color: #475569;
            line-height: 2;
          }

          .footer {
            display: flex;
            justify-content: space-between;
            margin-top: 65px;
            padding: 0 45px;
            color: #334155;
          }

          .line {
            border-top: 1px solid #64748b;
            padding-top: 10px;
            min-width: 180px;
          }

          .print-button {
            display: block;
            margin: 20px auto;
            padding: 12px 25px;
            background: #2563eb;
            color: white;
            border: none;
            border-radius: 8px;
            font-size: 16px;
            cursor: pointer;
          }

          @media print {
            body {
              padding: 0;
              background: white;
            }

            .certificate {
              margin: 0;
              max-width: none;
              min-height: 680px;
            }

            .print-button {
              display: none;
            }

            @page {
              size: landscape;
              margin: 10mm;
            }
          }
        </style>
      </head>

      <body>
        <button class="print-button" onclick="window.print()">
          Download / Save as PDF
        </button>

        <div class="certificate">
          <div class="logo">LEARNING PLATFORM</div>

          <h1>Certificate of Achievement</h1>

          <p class="subtitle">THIS CERTIFICATE IS PROUDLY PRESENTED TO</p>

          <div class="name">Student Name</div>

          <p class="details">
            For successfully completing the assessment and demonstrating
            knowledge in the course
          </p>

          <div class="course">${courseTitle}</div>

          <p class="details">
            Examination Score: ${result.score}/${result.total}<br>
            Percentage: ${result.percentage}%<br>
            Date of Achievement: ${date}
          </p>

          <div class="footer">
            <div class="line">Learning Platform</div>
            <div class="line">Authorized Signature</div>
          </div>
        </div>
      </body>
      </html>
    `);

    certificateWindow.document.close();
  };

  return (
    <main className="flex-1 min-w-0 bg-slate-50 p-8">

      <h1 className="text-3xl font-bold text-slate-800">
        Tests & Assessments
      </h1>

      <p className="text-slate-500 mt-2 mb-8">
        Complete your course video to become eligible for the exam.
      </p>

      {!selectedCourse && (
        <>
          <h2 className="text-xl font-bold text-slate-800 mb-5">
            Eligible Courses
          </h2>

          {eligibleCourses.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
              <GraduationCap
                size={45}
                className="mx-auto text-blue-600 mb-4"
              />

              <h2 className="text-lg font-bold text-slate-800">
                No Eligible Tests
              </h2>

              <p className="text-slate-500 mt-2">
                Watch a course video completely to unlock its test.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {eligibleCourses.map((course) => (
                <div
                  key={course.id}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm"
                >
                  <div className="bg-blue-50 text-blue-600 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                    <ClipboardCheck size={30} />
                  </div>

                  <h3 className="text-lg font-bold text-slate-800">
                    {course.title}
                  </h3>

                  <p className="text-sm text-slate-500 mt-2">
                    {course.description}
                  </p>

                  <p className="text-sm text-green-600 mt-4">
                    <CheckCircle size={16} className="inline mr-2" />
                    Video completed
                  </p>

                  <button
                    onClick={() => startExam(course)}
                    className="w-full mt-5 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl flex items-center justify-center gap-2"
                  >
                    <PlayCircle size={18} />
                    Start Exam
                  </button>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {selectedCourse && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6">

          <h2 className="text-2xl font-bold text-slate-800">
            {selectedCourse.title} Exam
          </h2>

          <p className="text-sm text-slate-500 mt-2 mb-6">
            20 questions · 4 options each · 70% required to pass
          </p>

          {loading && (
            <div className="text-blue-600 flex items-center gap-2">
              <LoaderCircle className="animate-spin" />
              Generating your questions...
            </div>
          )}

          {error && (
            <p className="text-red-600 bg-red-50 p-3 rounded-lg mb-4">
              {error}
            </p>
          )}

          {questions.map((question, index) => (
            <div key={index} className="border-b border-slate-200 py-5">
              <h3 className="font-semibold text-slate-800">
                {index + 1}. {question.question}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
                {question.options.map((option, optionIndex) => (
                  <label
                    key={optionIndex}
                    className={`border rounded-xl p-3 cursor-pointer ${
                      answers[index] === option
                        ? "border-blue-500 bg-blue-50"
                        : "border-slate-200"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${index}`}
                      value={option}
                      checked={answers[index] === option}
                      onChange={() =>
                        setAnswers((previous) => ({
                          ...previous,
                          [index]: option
                        }))
                      }
                      className="mr-2"
                    />

                    {option}
                  </label>
                ))}
              </div>
            </div>
          ))}

          {questions.length > 0 && !result && (
            <button
              onClick={submitExam}
              className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl"
            >
              Submit Exam
            </button>
          )}

          {result && (
            <div className="mt-6 bg-slate-50 border border-slate-200 rounded-xl p-6">

              <h3 className="text-xl font-bold text-slate-800">
                Exam Result
              </h3>

              <p className="mt-3 text-slate-700">
                Score: {result.score}/{result.total}
              </p>

              <p className="text-slate-700">
                Percentage: {result.percentage}%
              </p>

              <p className={`font-bold mt-3 ${
                result.passed ? "text-green-600" : "text-red-600"
              }`}>
                {result.passed
                  ? "Congratulations! You passed the exam."
                  : "You did not pass. Please try again."}
              </p>

              {result.passed && (
                <div className="mt-5">
                  <p className="text-sm text-slate-600 mb-4">
                    Your certificate is ready. Download it and submit it
                    through your Dashboard to complete this course.
                  </p>

                  <button
                    onClick={downloadCertificate}
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl flex items-center gap-2"
                  >
                    <Download size={19} />
                    Download Certificate (PDF)
                  </button>
                </div>
              )}
            </div>
          )}

          <button
            onClick={() => {
              setSelectedCourse(null);
              setQuestions([]);
              setAnswers({});
              setResult(null);
              setError("");
            }}
            className="mt-6 text-blue-600 hover:underline"
          >
            Back to Eligible Courses
          </button>

        </div>
      )}
    </main>
  );
}

export default ExamPlatform;
