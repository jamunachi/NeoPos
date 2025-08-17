from setuptools import setup, find_packages

with open("requirements.txt") as f:
    install_requires = [line.strip() for line in f if line.strip()]

setup(
    name="neopos_app",
    version="0.2.0",
    description="NeoPoS Frappe app: Recipes/Promotions hooks & endpoints (standalone monorepo)",
    author="NeoPoS Team",
    author_email="support@neopos.local",
    packages=find_packages(include=["neopos_app", "neopos_app.*"]),
    zip_safe=False,
    include_package_data=True,
    install_requires=install_requires,
)
