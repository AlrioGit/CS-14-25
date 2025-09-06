import os

BASE_DIR = os.path.abspath(os.path.dirname(__file__))

class Config:
    SECRET_KEY = 'SdUGHM8edsJBSA76asb_w24hds24H3khvfun_efghjdrEy87UQSHU657Yt4we67ydtfyhgj_wetyw74HVQHjukhfjhdgse'
    SQLALCHEMY_DATABASE_URI = 'sqlite:///' + os.path.join(BASE_DIR, 'database.db')
    SQLALCHEMY_TRACK_MODIFICATIONS = False