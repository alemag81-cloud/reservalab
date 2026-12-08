# ReservaLab

Sistema de gerenciamento de reservas de laboratorios.

## Identificacao

- Aluna: Alessandra Correa
- Instituicao: IFRS Campus Restinga
- Disciplina: Desenvolvimento de Sistemas 1

## Tecnologias utilizadas

- Python
- Django
- Django REST Framework
- SQLite
- Next.js
- React
- Tailwind CSS

## Funcionalidades

- Listagem de laboratorios.
- Consulta de agenda.
- Filtro de reservas por data.
- Cadastro de reservas.
- Edicao e cancelamento de reservas.
- Validacao de conflitos de horarios.
- Validacao de datas e horarios de funcionamento.

## Executar o backend

No terminal, a partir da raiz do projeto:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py migrate
python manage.py loaddata laboratorios
python manage.py runserver
```

API: http://127.0.0.1:8000/api/

## Executar o frontend

Abra outro terminal na raiz do projeto:

```powershell
cd frontend
npm install
npm run dev
```

Acesse: http://localhost:3000

## Testes automatizados

No terminal do backend:

```powershell
python manage.py test reservas
```

Resultado obtido: 8 testes executados com sucesso.

## Verificacao do frontend

No terminal do frontend:

```powershell
npm run lint
npm run build
```

## Regras de negocio

- Nao permitir reservas em datas passadas.
- Nao permitir conflitos de horarios no mesmo laboratorio.
- O horario final deve ser posterior ao inicial.
- Horario de funcionamento: 07:30 as 22:30.

