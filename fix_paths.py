import os

with open('../index.html', encoding='utf-8') as f:
    c = f.read()

c = c.replace('href="assets/', 'href="./assets/')
c = c.replace('src="assets/', 'src="./assets/')
c = c.replace("href='assets/", "href='./assets/")
c = c.replace("src='assets/", "src='./assets/")

with open('../index.html', 'w', encoding='utf-8') as f:
    f.write(c)
print("done")
