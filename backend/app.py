from flask import Flask, request, jsonify

app = Flask(__name__)


@app.route("/submit", methods=["POST"])
def submit_data():

    data = request.get_json()

    name = data.get("name")
    email = data.get("email")
    course = data.get("course")

    if not name or not email or not course:
        return jsonify({
            "message": "All fields are required"
        }), 400

    print("Student Information:")
    print("Name:", name)
    print("Email:", email)
    print("Course:", course)

    return jsonify({
        "message": "Student data submitted successfully!"
    }), 200


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)