import io
import os
import tempfile
try:
    from moviepy.editor import VideoFileClip, AudioFileClip
except ImportError:
    print("Error: moviepy.editor not found. Please install moviepy<2.0")
    VideoFileClip = None
    AudioFileClip = None
except Exception as e:
    print(f"Error importing moviepy: {e}")
    VideoFileClip = None
    AudioFileClip = None

from pydub import AudioSegment

def convert_audio(file, to_format="mp3"):
    with tempfile.NamedTemporaryFile(delete=False, suffix=f".{to_format}") as tmp_out:
        output_path = tmp_out.name
    
    # Save input to temp
    input_ext = file.filename.split('.')[-1] if hasattr(file, 'filename') else 'bin'
    with tempfile.NamedTemporaryFile(delete=False, suffix=f".{input_ext}") as tmp_in:
        tmp_in.write(file.read())
        input_path = tmp_in.name

    try:
        # Load audio
        if input_ext.lower() in ['mp4', 'avi', 'mov', 'mkv', 'wmv', 'webm']:
             # Extract audio from video
             video = VideoFileClip(input_path)
             video.audio.write_audiofile(output_path)
             video.close()
        else:
             # Audio to Audio
             audio = AudioSegment.from_file(input_path)
             audio.export(output_path, format=to_format)
        
        with open(output_path, "rb") as f:
            output = io.BytesIO(f.read())
            
        return output
    except Exception as e:
        print(f"Audio conversion failed: {e}")
        return None
    finally:
        if os.path.exists(input_path): os.remove(input_path)
        if os.path.exists(output_path): os.remove(output_path)

def convert_video(file, to_format="mp4"):
    with tempfile.NamedTemporaryFile(delete=False, suffix=f".{to_format}") as tmp_out:
        output_path = tmp_out.name
    
    input_ext = file.filename.split('.')[-1] if hasattr(file, 'filename') else 'bin'
    with tempfile.NamedTemporaryFile(delete=False, suffix=f".{input_ext}") as tmp_in:
        tmp_in.write(file.read())
        input_path = tmp_in.name
    
    try:
        if to_format == "gif":
            clip = VideoFileClip(input_path)
            clip.write_gif(output_path)
            clip.close()
        else:
            clip = VideoFileClip(input_path)
            clip.write_videofile(output_path, codec="libx264" if to_format == "mp4" else None)
            clip.close()
            
        with open(output_path, "rb") as f:
            output = io.BytesIO(f.read())
            
        return output
    except Exception as e:
        print(f"Video conversion failed: {e}")
        return None
    finally:
        if os.path.exists(input_path): os.remove(input_path)
        if os.path.exists(output_path): os.remove(output_path)
