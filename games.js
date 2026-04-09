class QuantumGames {
    constructor() {
        this.currentGame = null;
        this.gameStates = {};
        this.scores = {
            spaceRace: 0,
            memory: 0,
            shooter: 0,
            puzzle: 0
        };
    }
    startSpaceRace() {
        const canvas = document.getElementById('spaceRaceGame');
        const ctx = canvas.getContext('2d');
        
        this.gameStates.spaceRace = {
            player: { x: 50, y: 125, speed: 0 },
            obstacles: [],
            stars: [],
            score: 0,
            gameRunning: true,
            speed: 3
        };

        for (let i = 0; i < 50; i++) {
            this.gameStates.spaceRace.stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2,
                speed: Math.random() * 2 + 1
            });
        }

        const gameLoop = () => {
            if (!this.gameStates.spaceRace.gameRunning) return;
            
            ctx.fillStyle = '#000';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

           
            ctx.fillStyle = '#fff';
            this.gameStates.spaceRace.stars.forEach(star => {
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
                ctx.fill();
                
                star.x -= star.speed;
                if (star.x < 0) {
                    star.x = canvas.width;
                    star.y = Math.random() * canvas.height;
                }
            });

            if (Math.random() < 0.02) {
                this.gameStates.spaceRace.obstacles.push({
                    x: canvas.width,
                    y: Math.random() * (canvas.height - 40) + 20,
                    width: 30,
                    height: 30,
                    speed: this.gameStates.spaceRace.speed
                });
            }

            ctx.fillStyle = '#ff00ff';
            this.gameStates.spaceRace.obstacles = this.gameStates.spaceRace.obstacles.filter(obstacle => {
                obstacle.x -= obstacle.speed;
                
                ctx.shadowBlur = 10;
                ctx.shadowColor = '#ff00ff';
                ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
                ctx.shadowBlur = 0;
                
                if (this.checkCollision(
                    {x: this.gameStates.spaceRace.player.x, y: this.gameStates.spaceRace.player.y, width: 30, height: 20},
                    obstacle
                )) {
                    this.gameStates.spaceRace.gameRunning = false;
                    this.showGameOver(ctx, canvas, 'Corrida Espacial', this.gameStates.spaceRace.score);
                    return false;
                }
                
                return obstacle.x > -obstacle.width;
            });

            ctx.fillStyle = '#00ff88';
            ctx.shadowBlur = 15;
            ctx.shadowColor = '#00ff88';
            
            ctx.beginPath();
            ctx.moveTo(this.gameStates.spaceRace.player.x, this.gameStates.spaceRace.player.y);
            ctx.lineTo(this.gameStates.spaceRace.player.x + 30, this.gameStates.spaceRace.player.y + 10);
            ctx.lineTo(this.gameStates.spaceRace.player.x + 30, this.gameStates.spaceRace.player.y - 10);
            ctx.closePath();
            ctx.fill();
            
            ctx.fillStyle = '#00d4ff';
            ctx.fillRect(this.gameStates.spaceRace.player.x - 10, this.gameStates.spaceRace.player.y - 5, 10, 10);
            
            ctx.shadowBlur = 0;

            this.gameStates.spaceRace.score++;
            ctx.fillStyle = '#fff';
            ctx.font = 'bold 16px Orbitron';
            ctx.fillText(`Score: ${this.gameStates.spaceRace.score}`, 10, 30);

            if (this.gameStates.spaceRace.score % 100 === 0) {
                this.gameStates.spaceRace.speed += 0.5;
            }

            requestAnimationFrame(gameLoop);
        };

        // Controles
        const handleKeyPress = (e) => {
            if (!this.gameStates.spaceRace.gameRunning) return;
            
            if (e.key === 'ArrowUp' && this.gameStates.spaceRace.player.y > 10) {
                this.gameStates.spaceRace.player.y -= 15;
            }
            if (e.key === 'ArrowDown' && this.gameStates.spaceRace.player.y < canvas.height - 30) {
                this.gameStates.spaceRace.player.y += 15;
            }
        };

        document.addEventListener('keydown', handleKeyPress);
        this.currentGame = { cleanup: () => document.removeEventListener('keydown', handleKeyPress) };

        gameLoop();
    }

    startMemoryGame() {
        const canvas = document.getElementById('memoryGame');
        const ctx = canvas.getContext('2d');
        
        const symbols = ['?', '!', '@', '#', '$', '%', '&', '*'];
        const cards = [];
        let flippedCards = [];
        let matchedPairs = 0;
        let moves = 0;

        for (let i = 0; i < 8; i++) {
            cards.push({ symbol: symbols[i], flipped: false, matched: false, x: (i % 4) * 90 + 50, y: Math.floor(i / 4) * 100 + 50 });
            cards.push({ symbol: symbols[i], flipped: false, matched: false, x: (i % 4) * 90 + 50, y: Math.floor(i / 4) * 100 + 150 });
        }

        cards.sort(() => Math.random() - 0.5);

        const drawCards = () => {
            ctx.fillStyle = '#000';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            cards.forEach((card, index) => {
                if (card.matched) {
                    ctx.fillStyle = '#00ff88';
                } else if (card.flipped) {
                    ctx.fillStyle = '#00d4ff';
                } else {
                    ctx.fillStyle = '#ff00ff';
                }

                ctx.shadowBlur = card.flipped || card.matched ? 15 : 5;
                ctx.shadowColor = card.matched ? '#00ff88' : (card.flipped ? '#00d4ff' : '#ff00ff');
                ctx.fillRect(card.x, card.y, 70, 70);
                ctx.shadowBlur = 0;

                if (card.flipped || card.matched) {
                    ctx.fillStyle = '#fff';
                    ctx.font = 'bold 24px Orbitron';
                    ctx.textAlign = 'center';
                    ctx.fillText(card.symbol, card.x + 35, card.y + 45);
                } else {
                    ctx.strokeStyle = '#fff';
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.moveTo(card.x + 10, card.y + 10);
                    ctx.lineTo(card.x + 60, card.y + 60);
                    ctx.moveTo(card.x + 60, card.y + 10);
                    ctx.lineTo(card.x + 10, card.y + 60);
                    ctx.stroke();
                }
            });

            ctx.fillStyle = '#fff';
            ctx.font = 'bold 16px Orbitron';
            ctx.textAlign = 'left';
            ctx.fillText(`Pares: ${matchedPairs}/8`, 10, 25);
            ctx.fillText(`Movimentos: ${moves}`, 10, 45);

            if (matchedPairs === 8) {
                this.showGameOver(ctx, canvas, 'Memória Neural', 1000 - moves * 10);
            }
        };

        const handleCardClick = (e) => {
            if (flippedCards.length >= 2) return;

            const rect = canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            cards.forEach((card, index) => {
                if (!card.flipped && !card.matched &&
                    x >= card.x && x <= card.x + 70 &&
                    y >= card.y && y <= card.y + 70) {
                    
                    card.flipped = true;
                    flippedCards.push(index);

                    if (flippedCards.length === 2) {
                        moves++;
                        setTimeout(() => {
                            if (cards[flippedCards[0]].symbol === cards[flippedCards[1]].symbol) {
                                cards[flippedCards[0]].matched = true;
                                cards[flippedCards[1]].matched = true;
                                matchedPairs++;
                            } else {
                                cards[flippedCards[0]].flipped = false;
                                cards[flippedCards[1]].flipped = false;
                            }
                            flippedCards = [];
                            drawCards();
                        }, 1000);
                    }
                    drawCards();
                }
            });
        };

        canvas.addEventListener('click', handleCardClick);
        this.currentGame = { cleanup: () => canvas.removeEventListener('click', handleCardClick) };

        drawCards();
    }

    startShooterGame() {
        const canvas = document.getElementById('shooterGame');
        const ctx = canvas.getContext('2d');
        
        this.gameStates.shooter = {
            player: { x: canvas.width / 2, y: canvas.height - 50 },
            bullets: [],
            enemies: [],
            score: 0,
            gameRunning: true,
            enemySpeed: 1
        };

        const gameLoop = () => {
            if (!this.gameStates.shooter.gameRunning) return;
            
            ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            if (Math.random() < 0.02) {
                this.gameStates.shooter.enemies.push({
                    x: Math.random() * (canvas.width - 30),
                    y: -30,
                    width: 30,
                    height: 30,
                    speed: this.gameStates.shooter.enemySpeed
                });
            }

            ctx.fillStyle = '#ff00ff';
            this.gameStates.shooter.enemies = this.gameStates.shooter.enemies.filter(enemy => {
                enemy.y += enemy.speed;
                
                ctx.shadowBlur = 10;
                ctx.shadowColor = '#ff00ff';
                ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);
                ctx.shadowBlur = 0;
                
                if (this.checkCollision(enemy, this.gameStates.shooter.player)) {
                    this.gameStates.shooter.gameRunning = false;
                    this.showGameOver(ctx, canvas, 'Tiro Quântico', this.gameStates.shooter.score);
                    return false;
                }
                
                return enemy.y < canvas.height;
            });

            ctx.fillStyle = '#00ff88';
            this.gameStates.shooter.bullets = this.gameStates.shooter.bullets.filter(bullet => {
                bullet.y -= 8;
                
                ctx.shadowBlur = 15;
                ctx.shadowColor = '#00ff88';
                ctx.fillRect(bullet.x - 2, bullet.y, 4, 10);
                ctx.shadowBlur = 0;
                
                let hit = false;
                this.gameStates.shooter.enemies = this.gameStates.shooter.enemies.filter(enemy => {
                    if (this.checkCollision(bullet, enemy)) {
                        this.gameStates.shooter.score += 10;
                        hit = true;
                        return false;
                    }
                    return true;
                });
                
                return bullet.y > 0 && !hit;
            });

            ctx.fillStyle = '#00d4ff';
            ctx.shadowBlur = 15;
            ctx.shadowColor = '#00d4ff';
            ctx.fillRect(this.gameStates.shooter.player.x - 15, this.gameStates.shooter.player.y, 30, 20);
            ctx.shadowBlur = 0;

            ctx.fillStyle = '#fff';
            ctx.font = 'bold 16px Orbitron';
            ctx.fillText(`Score: ${this.gameStates.shooter.score}`, 10, 30);

            requestAnimationFrame(gameLoop);
        };

        const handleMouseMove = (e) => {
            if (!this.gameStates.shooter.gameRunning) return;
            
            const rect = canvas.getBoundingClientRect();
            this.gameStates.shooter.player.x = e.clientX - rect.left;
        };

        const handleClick = () => {
            if (!this.gameStates.shooter.gameRunning) return;
            
            this.gameStates.shooter.bullets.push({
                x: this.gameStates.shooter.player.x,
                y: this.gameStates.shooter.player.y,
                width: 4,
                height: 10
            });
        };

        canvas.addEventListener('mousemove', handleMouseMove);
        canvas.addEventListener('click', handleClick);
        
        this.currentGame = { 
            cleanup: () => {
                canvas.removeEventListener('mousemove', handleMouseMove);
                canvas.removeEventListener('click', handleClick);
            }
        };

        gameLoop();
    }

    startPuzzleGame() {
        const canvas = document.getElementById('puzzleGame');
        const ctx = canvas.getContext('2d');
        
        const gridSize = 3;
        const tileSize = 80;
        const tiles = [];
        let emptyPos = { row: 2, col: 2 };
        let moves = 0;

        for (let row = 0; row < gridSize; row++) {
            for (let col = 0; col < gridSize; col++) {
                if (row === 2 && col === 2) continue;
                tiles.push({
                    value: row * gridSize + col + 1,
                    currentRow: row,
                    currentCol: col,
                    targetRow: row,
                    targetCol: col
                });
            }
        }

        for (let i = 0; i < 100; i++) {
            const possibleMoves = this.getPossibleMoves(emptyPos, gridSize);
            const randomMove = possibleMoves[Math.floor(Math.random() * possibleMoves.length)];
            this.swapTiles(emptyPos, randomMove, tiles);
            emptyPos = randomMove;
        }

        const drawPuzzle = () => {
            ctx.fillStyle = '#000';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.strokeStyle = '#ffd700';
            ctx.lineWidth = 2;
            for (let i = 0; i <= gridSize; i++) {
                ctx.beginPath();
                ctx.moveTo(40 + i * tileSize, 50);
                ctx.lineTo(40 + i * tileSize, 50 + gridSize * tileSize);
                ctx.stroke();
                
                ctx.beginPath();
                ctx.moveTo(40, 50 + i * tileSize);
                ctx.lineTo(40 + gridSize * tileSize, 50 + i * tileSize);
                ctx.stroke();
            }

            tiles.forEach(tile => {
                const x = 40 + tile.currentCol * tileSize;
                const y = 50 + tile.currentRow * tileSize;
                
                if (tile.currentRow === tile.targetRow && tile.currentCol === tile.targetCol) {
                    ctx.fillStyle = '#00ff88';
                } else {
                    ctx.fillStyle = '#ffd700';
                }
                
                ctx.shadowBlur = 10;
                ctx.shadowColor = ctx.fillStyle;
                ctx.fillRect(x + 5, y + 5, tileSize - 10, tileSize - 10);
                ctx.shadowBlur = 0;
                
                ctx.fillStyle = '#000';
                ctx.font = 'bold 24px Orbitron';
                ctx.textAlign = 'center';
                ctx.fillText(tile.value, x + tileSize / 2, y + tileSize / 2 + 8);
            });

            ctx.fillStyle = '#fff';
            ctx.font = 'bold 16px Orbitron';
            ctx.textAlign = 'left';
            ctx.fillText(`Movimentos: ${moves}`, 10, 30);

            const isComplete = tiles.every(tile => 
                tile.currentRow === tile.targetRow && tile.currentCol === tile.targetCol
            );
            
            if (isComplete) {
                this.showGameOver(ctx, canvas, 'Puzzle Holográfico', 1000 - moves * 5);
            }
        };

        const handleClick = (e) => {
            const rect = canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const col = Math.floor((x - 40) / tileSize);
            const row = Math.floor((y - 50) / tileSize);

            if (row >= 0 && row < gridSize && col >= 0 && col < gridSize) {
                if (this.isAdjacent(row, col, emptyPos)) {
                    this.swapTiles({ row, col }, emptyPos, tiles);
                    emptyPos = { row, col };
                    moves++;
                    drawPuzzle();
                }
            }
        };

        canvas.addEventListener('click', handleClick);
        this.currentGame = { cleanup: () => canvas.removeEventListener('click', handleClick) };

        drawPuzzle();
    }

    checkCollision(obj1, obj2) {
        return obj1.x < obj2.x + obj2.width &&
               obj1.x + obj1.width > obj2.x &&
               obj1.y < obj2.y + obj2.height &&
               obj1.y + obj1.height > obj2.y;
    }

    showGameOver(ctx, canvas, gameName, score) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#00ff88';
        ctx.font = 'bold 24px Orbitron';
        ctx.textAlign = 'center';
        ctx.fillText('GAME OVER', canvas.width / 2, canvas.height / 2 - 30);
        
        ctx.fillStyle = '#fff';
        ctx.font = '18px Orbitron';
        ctx.fillText(`${gameName}`, canvas.width / 2, canvas.height / 2);
        ctx.fillText(`Score: ${score}`, canvas.width / 2, canvas.height / 2 + 30);
    }

    getPossibleMoves(emptyPos, gridSize) {
        const moves = [];
        const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];
        
        directions.forEach(([dRow, dCol]) => {
            const newRow = emptyPos.row + dRow;
            const newCol = emptyPos.col + dCol;
            
            if (newRow >= 0 && newRow < gridSize && newCol >= 0 && newCol < gridSize) {
                moves.push({ row: newRow, col: newCol });
            }
        });
        
        return moves;
    }

    isAdjacent(row1, col1, row2, col2) {
        return (Math.abs(row1 - row2) === 1 && col1 === col2) ||
               (Math.abs(col1 - col2) === 1 && row1 === row2);
    }

    swapTiles(pos1, pos2, tiles) {
        const tile1 = tiles.find(t => t.currentRow === pos1.row && t.currentCol === pos1.col);
        const tile2 = tiles.find(t => t.currentRow === pos2.row && t.currentCol === pos2.col);
        
        if (tile1) {
            tile1.currentRow = pos2.row;
            tile1.currentCol = pos2.col;
        }
        if (tile2) {
            tile2.currentRow = pos1.row;
            tile2.currentCol = pos1.col;
        }
    }

    cleanup() {
        if (this.currentGame) {
            this.currentGame.cleanup();
            this.currentGame = null;
        }
    }
}

const quantumGames = new QuantumGames();

function startSpaceRace() {
    quantumGames.cleanup();
    quantumGames.startSpaceRace();
}

function startMemoryGame() {
    quantumGames.cleanup();
    quantumGames.startMemoryGame();
}

function startShooterGame() {
    quantumGames.cleanup();
    quantumGames.startShooterGame();
}

function startPuzzleGame() {
    quantumGames.cleanup();
    quantumGames.startPuzzleGame();
}
