from flask import Flask, render_template, request
from detector import count_objects
import os

app = Flask(__name__)

UPLOAD_FOLDER = "uploads"
OUTPUT_VIDEO = "static/output.mp4"

@app.route("/", methods=["GET", "POST"])
def index():
    count = None
    if request.method == "POST":
        video = request.files["video"]
        video_path = os.path.join(UPLOAD_FOLDER, "video.mp4")
        video.save(video_path)

        count = count_objects(video_path, OUTPUT_VIDEO)

    return render_template("index.html", count=count)

if __name__ == "__main__":
    app.run(debug=True)
