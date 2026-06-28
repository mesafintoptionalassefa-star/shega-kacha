# 1. ዋናውን የፕሮጀክት ፎልደር መፍጠር እና መግባት
mkdir shega-kacha
cd shega-kacha

# 2. የባክኤንድ እና ፍሮንትኤንድ ፎልደሮችን መፍጠር
mkdir -p backend/config backend/middleware backend/controllers frontend/src

# 3. የጊት መቆጣጠሪያ መጀመር
git init

# 4. ለናሙና ያህል ፈጣን ማስታወሻ ፋይል መፍጠር (ለጊዜው ጊት ባዶ ፎልደር ስለማይጭን)
echo "# Shega Kacha Premium Mini App" > README.md