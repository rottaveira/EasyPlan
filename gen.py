#!/usr/bin/env python3
"""Generate all Go source files for the PlanoFacil clean architecture backend."""
import os

def w(path, content):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"  wrote {path}")

print("Generating PlanoFacil Go backend...")

# ─── internal/calendar/calendar.go ──────────────────────────────────
w("internal/calendar/calendar.go", r'''package calendar

import (
	"fmt"
	"strconv"
	"strings"
	"time"

	"planofacil/internal/domain"
)

func Semanas() []domain.Semana {
	return []domain.Semana{
		{N:"01",L:"12/01 a 16/01",S:"2026-01-12",Bim:"1º"},{N:"02",L:"19/01 a 23/01",S:"2026-01-19",Bim:"1º"},
		{N:"03",L:"26/01 a 30/01",S:"2026-01-26",Bim:"1º"},{N:"04",L:"02/02 a 06/02",S:"2026-02-02",Bim:"1º"},
		{N:"05",L:"09/02 a 13/02",S:"2026-02-09",Bim:"1º"},{N:"06",L:"16/02 a 20/02",S:"2026-02-16",Bim:"1º"},
		{N:"07",L:"23/02 a 27/02",S:"2026-02-23",Bim:"1º"},{N:"08",L:"02/03 a 06/03",S:"2026-03-02",Bim:"1º"},
		{N:"09",L:"09/03 a 13/03",S:"2026-03-09",Bim:"1º"},{N:"10",L:"16/03 a 20/03",S:"2026-03-16",Bim:"1º"},
		{N:"11",L:"23/03 a 27/03",S:"2026-03-23",Bim:"1º"},{N:"12",L:"30/03 a 03/04",S:"2026-03-30",Bim:"1º"},
		{N:"13",L:"06/04 a 10/04",S:"2026-04-06",Bim:"2º"},{N:"14",L:"13/04 a 17/04",S:"2026-04-13",Bim:"2º"},
		{N:"15",L:"20/04 a 24/04",S:"2026-04-20",Bim:"2º"},{N:"16",L:"27/04 a 01/05",S:"2026-04-27",Bim:"2º"},
		{N:"17",L:"04/05 a 08/05",S:"2026-05-04",Bim:"2º"},{N:"18",L:"11/05 a 15/05",S:"2026-05-11",Bim:"2º"},
		{N:"19",L:"18/05 a 22/05",S:"2026-05-18",Bim:"2º"},{N:"20",L:"25/05 a 29/05",S:"2026-05-25",Bim:"2º"},
		{N:"21",L:"01/06 a 05/06",S:"2026-06-01",Bim:"2º"},{N:"22",L:"08/06 a 12/06",S:"2026-06-08",Bim:"2º"},
		{N:"23",L:"15/06 a 19/06",S:"2026-06-15",Bim:"2º"},{N:"24",L:"22/06 a 26/06",S:"2026-06-22",Bim:"2º"},
		{N:"25",L:"29/06 a 30/06",S:"2026-06-29",Bim:"2º"},
		{N:"26",L:"01/07 a 01/07",S:"2026-07-01",Bim:"3º"},
		{N:"27",L:"03/08 a 07/08",S:"2026-08-03",Bim:"3º"},{N:"28",L:"10/08 a 14/08",S:"2026-08-10",Bim:"3º"},
		{N:"29",L:"17/08 a 21/08",S:"2026-08-17",Bim:"3º"},{N:"30",L:"24/08 a 28/08",S:"2026-08-24",Bim:"3º"},
		{N:"31",L:"31/08 a 04/09",S:"2026-08-31",Bim:"3º"},{N:"32",L:"08/09 a 12/09",S:"2026-09-08",Bim:"3º"},
		{N:"33",L:"15/09 a 19/09",S:"2026-09-15",Bim:"3º"},{N:"34",L:"21/09 a 25/09",S:"2026-09-21",Bim:"3º"},
		{N:"35",L:"28/09 a 02/10",S:"2026-09-28",Bim:"3º"},
		{N:"36",L:"05/10 a 09/10",S:"2026-10-05",Bim:"4º"},{N:"37",L:"13/10 a 17/10",S:"2026-10-13",Bim:"4º"},
		{N:"38",L:"19/10 a 23/10",S:"2026-10-19",Bim:"4º"},{N:"39",L:"26/10 a 30/10",S:"2026-10-26",Bim:"4º"},
		{N:"40",L:"03/11 a 07/11",S:"2026-11-03",Bim:"4º"},{N:"41",L:"09/11 a 13/11",S:"2026-11-09",Bim:"4º"},
		{N:"42",L:"16/11 a 20/11",S:"2026-11-16",Bim:"4º"},{N:"43",L:"23/11 a 27/11",S:"2026-11-23",Bim:"4º"},
		{N:"44",L:"30/11 a 04/12",S:"2026-11-30",Bim:"4º"},{N:"45",L:"07/12 a 11/12",S:"2026-12-07",Bim:"4º"},
		{N:"46",L:"14/12 a 17/12",S:"2026-12-14",Bim:"4º"},
	}
}

func SemAula() map[string]string {
	return map[string]string{
		"2026-01-01":"Feriado: Confraternização Universal",
		"2026-01-02":"Recesso","2026-01-05":"Recesso","2026-01-06":"Recesso",
		"2026-01-07":"Recesso","2026-01-08":"Recesso","2026-01-09":"Recesso",
		"2026-02-16":"Recesso (Carnaval)","2026-02-17":"Feriado: Carnaval","2026-02-18":"Recesso (Carnaval)",
		"2026-04-03":"Feriado: Paixão de Cristo","2026-04-20":"Recesso","2026-04-21":"Feriado: Tiradentes",
		"2026-05-01":"Feriado: Dia do Trabalho",
		"2026-06-04":"Feriado: Corpus Christi","2026-06-05":"Recesso",
		"2026-07-02":"Férias","2026-07-03":"Férias","2026-07-06":"Férias","2026-07-07":"Férias",
		"2026-07-08":"Férias","2026-07-09":"Férias","2026-07-10":"Férias","2026-07-13":"Férias",
		"2026-07-14":"Férias","2026-07-15":"Férias","2026-07-16":"Férias","2026-07-17":"Férias",
		"2026-07-20":"Férias","2026-07-21":"Férias","2026-07-22":"Férias","2026-07-23":"Férias",
		"2026-07-24":"Férias","2026-07-27":"Férias","2026-07-28":"Férias","2026-07-29":"Férias",
		"2026-07-30":"Férias","2026-07-31":"Recesso coletivo",
		"2026-09-07":"Feriado: Independência","2026-09-14":"Recesso","2026-09-15":"Feriado: Padroeira Caldas Novas",
		"2026-10-12":"Feriado: N.S. Aparecida","2026-10-21":"Feriado: Aniv. Caldas Novas","2026-10-28":"Feriado: Dia Servidor Público",
		"2026-11-02":"Feriado: Finados","2026-11-15":"Feriado: Proclamação da República","2026-11-20":"Feriado: Consciência Negra",
		"2026-12-21":"Recesso","2026-12-22":"Recesso","2026-12-23":"Recesso","2026-12-24":"Recesso",
		"2026-12-25":"Feriado: Natal","2026-12-28":"Recesso","2026-12-29":"Recesso","2026-12-30":"Recesso","2026-12-31":"Recesso",
	}
}

func Eventos() map[string]string {
	return map[string]string{
		"2026-01-12":"Planejamento (sem alunos)","2026-01-13":"Planejamento (sem alunos)",
		"2026-01-14":"Planejamento (sem alunos)","2026-01-15":"Planejamento (sem alunos)","2026-01-16":"Planejamento (sem alunos)",
		"2026-01-19":"Inicio do ano letivo | Projeto Boas Vindas | Reuniao de pais 19h30",
		"2026-01-20":"Projeto Boas Vindas","2026-01-21":"Projeto Boas Vindas",
		"2026-01-22":"Projeto Boas Vindas","2026-01-23":"Projeto Boas Vindas",
		"2026-02-06":"Encontro coletivo","2026-02-09":"Encontro coletivo",
		"2026-03-23":"Semana de Avaliacao","2026-03-24":"Semana de Avaliacao",
		"2026-03-25":"Semana de Avaliacao","2026-03-26":"Semana de Avaliacao","2026-03-27":"Semana de Avaliacao",
		"2026-03-30":"Avaliacao 2a chamada","2026-03-31":"Recuperacao bimestral",
		"2026-04-01":"Recuperacao bimestral","2026-04-02":"Recuperacao bimestral",
		"2026-04-06":"Projeto Pascoa","2026-04-07":"Projeto Pascoa",
		"2026-04-08":"Projeto Pascoa","2026-04-09":"Projeto Pascoa",
		"2026-04-10":"Projeto Pascoa | Conselho de Classe",
		"2026-04-13":"Reuniao de Pais + Conselho de Classe",
		"2026-04-30":"Exposicao Literaria",
		"2026-05-01":"Projeto Dia das Maes","2026-05-04":"Projeto Dia das Maes",
		"2026-05-05":"Projeto Dia das Maes","2026-05-06":"Projeto Dia das Maes",
		"2026-05-07":"Projeto Dia das Maes","2026-05-08":"Festa de Dia das Maes",
		"2026-05-22":"Encontro coletivo","2026-05-25":"Encontro coletivo","2026-05-29":"Feira de Ciencias",
		"2026-06-01":"Projeto Cultivar e Guardar","2026-06-02":"Projeto Cultivar e Guardar","2026-06-03":"Projeto Cultivar e Guardar",
		"2026-06-15":"Avaliacao 2 (AV2) | Projeto Vovos","2026-06-16":"Avaliacao 2 (AV2) | Projeto Vovos",
		"2026-06-17":"Avaliacao 2 (AV2) | Projeto Vovos","2026-06-18":"Avaliacao 2 (AV2) | Projeto Vovos","2026-06-19":"Avaliacao 2 (AV2) | Projeto Vovos",
		"2026-06-22":"Avaliacao 2a chamada","2026-06-23":"Avaliacao 2a chamada",
		"2026-06-24":"Recuperacao Semestral","2026-06-25":"Recuperacao Semestral","2026-06-26":"Recuperacao Semestral",
		"2026-06-29":"Reuniao de Pais + Conselho de Classe","2026-06-30":"Conselho de Classe",
		"2026-07-01":"Ultimo dia letivo 1o sem.",
		"2026-08-03":"Inicio do 2o semestre","2026-08-11":"Dia do Estudante","2026-08-31":"Encontro coletivo",
		"2026-09-21":"Semana de Avaliacao","2026-09-22":"Semana de Avaliacao",
		"2026-09-23":"Semana de Avaliacao","2026-09-24":"Semana de Avaliacao","2026-09-25":"Semana de Avaliacao",
		"2026-09-28":"Avaliacao 2a chamada","2026-09-29":"Avaliacao 2a chamada",
		"2026-10-02":"Recuperacao bimestral","2026-10-05":"Reuniao de Pais + Conselho de Classe",
		"2026-11-09":"Encontro coletivo",
		"2026-11-23":"Semana de Avaliacao","2026-11-24":"Semana de Avaliacao",
		"2026-11-25":"Semana de Avaliacao","2026-11-26":"Semana de Avaliacao","2026-11-27":"Semana de Avaliacao",
		"2026-11-30":"Avaliacao 2a chamada","2026-12-01":"Avaliacao 2a chamada",
		"2026-12-02":"Recuperacao Final","2026-12-03":"Recuperacao Final",
		"2026-12-04":"Recuperacao Final + Formatura",
		"2026-12-07":"Reuniao + Conselho Final + Rec. Final","2026-12-08":"Recuperacao Final","2026-12-09":"Recuperacao Final",
		"2026-12-14":"Recuperacao Final","2026-12-15":"Recuperacao Final",
		"2026-12-16":"Conselho Final + Termino do ano letivo","2026-12-17":"Dia letivo",
	}
}

var EventosBloqueantes = []string{"Encontro coletivo", "Avaliação", "Recuperação", "Conselho de Classe"}

func EventoBloqueia(motivo string) bool {
	if motivo == "" { return false }
	m := strings.ToLower(motivo)
	for _, ev := range EventosBloqueantes {
		if strings.Contains(m, strings.ToLower(ev)) { return true }
	}
	return false
}

func GetDatas(isoStart string) []domain.DiaInfo {
	t, err := time.Parse("2006-01-02", isoStart)
	if err != nil { return nil }
	dias := make([]domain.DiaInfo, 5)
	semAula := SemAula()
	eventos := Eventos()
	for i := 0; i < 5; i++ {
		d := t.AddDate(0, 0, i)
		iso := d.Format("2006-01-02")
		dias[i] = domain.DiaInfo{
			ISO: iso, Fmt: fmt.Sprintf("%02d/%02d", d.Day(), d.Month()),
			SemAula: semAula[iso], Evento: eventos[iso],
		}
	}
	return dias
}

func Turmas() map[string]domain.Turma {
	return map[string]domain.Turma{
		"3ano":{Key:"3ano",Label:"3º Ano",Seg:"ENSINO FUNDAMENTAL 1",SegTipo:"F1",Ano:"3º",Entrada:"16h25",DiaER:"quinta",HorarioER:"16h25 às 17h10"},
		"4ano":{Key:"4ano",Label:"4º Ano",Seg:"ENSINO FUNDAMENTAL 1",SegTipo:"F1",Ano:"4º",Entrada:"17h10",DiaER:"quinta",HorarioER:"17h10 às 17h55"},
		"5ano":{Key:"5ano",Label:"5º Ano",Seg:"ENSINO FUNDAMENTAL 1",SegTipo:"F1",Ano:"5º",Entrada:"17h10",DiaER:"quinta",HorarioER:"17h10 às 17h55"},
		"6ano":{Key:"6ano",Label:"6º Ano",Seg:"ENSINO FUNDAMENTAL 2",SegTipo:"F2",Ano:"6º",Entrada:"09h30",DiaER:"sexta",HorarioER:"09h30 às 10h10"},
		"7ano":{Key:"7ano",Label:"7º Ano",Seg:"ENSINO FUNDAMENTAL 2",SegTipo:"F2",Ano:"7º",Entrada:"09h30",DiaER:"sexta",HorarioER:"09h30 às 10h10"},
		"8ano":{Key:"8ano",Label:"8º Ano",Seg:"ENSINO FUNDAMENTAL 2",SegTipo:"F2",Ano:"8º",Entrada:"11h10",DiaER:"quinta",HorarioER:"11h10 às 11h55"},
		"9ano":{Key:"9ano",Label:"9º Ano",Seg:"ENSINO FUNDAMENTAL 2",SegTipo:"F2",Ano:"9º",Entrada:"11h10",DiaER:"quinta",HorarioER:"11h10 às 11h55"},
		"1em":{Key:"1em",Label:"1º E.M.",Seg:"ENSINO MÉDIO",SegTipo:"F2",Ano:"1EM",Entrada:"11h55",DiaER:"sexta",HorarioER:"11h55 às 12h25"},
	}
}

func TurmaOrdem() []string { return []string{"3ano","4ano","5ano","6ano","7ano","8ano","9ano","1em"} }

func BNCC() map[string][]domain.HabilidadeBNCC {
	return map[string][]domain.HabilidadeBNCC{
		"3º":{{Codigo:"EF03ER01",Descricao:"Identificar e respeitar os diferentes espaços e territórios religiosos."},{Codigo:"EF03ER02",Descricao:"Caracterizar os espaços e territórios religiosos como locais de realização das práticas celebrativas."},{Codigo:"EF03ER03",Descricao:"Identificar e respeitar práticas celebrativas de diferentes tradições religiosas."},{Codigo:"EF03ER04",Descricao:"Caracterizar as práticas celebrativas como parte integrante das manifestações religiosas."},{Codigo:"EF03ER05",Descricao:"Reconhecer as indumentárias utilizadas em diferentes manifestações religiosas."},{Codigo:"EF03ER06",Descricao:"Caracterizar as indumentárias como elementos integrantes das identidades religiosas."}},
		"4º":{{Codigo:"EF04ER01",Descricao:"Identificar ritos presentes no cotidiano pessoal, familiar, escolar e comunitário."},{Codigo:"EF04ER02",Descricao:"Identificar ritos e suas funções em diferentes tradições religiosas."},{Codigo:"EF04ER03",Descricao:"Caracterizar ritos de iniciação e de passagem em diversos grupos religiosos."},{Codigo:"EF04ER04",Descricao:"Identificar as diversas formas de expressão da espiritualidade."},{Codigo:"EF04ER05",Descricao:"Identificar representações religiosas em diferentes expressões artísticas."},{Codigo:"EF04ER06",Descricao:"Identificar nomes, significados e representações de divindades."},{Codigo:"EF04ER07",Descricao:"Reconhecer e respeitar as ideias de divindades de diferentes tradições."}},
		"5º":{{Codigo:"EF05ER01",Descricao:"Identificar e respeitar acontecimentos sagrados de diferentes culturas."},{Codigo:"EF05ER02",Descricao:"Identificar mitos de criação em diferentes culturas e tradições religiosas."},{Codigo:"EF05ER03",Descricao:"Reconhecer funções e mensagens religiosas contidas nos mitos de criação."},{Codigo:"EF05ER04",Descricao:"Reconhecer a importância da tradição oral."},{Codigo:"EF05ER05",Descricao:"Identificar elementos da tradição oral nas culturas indígenas, afro-brasileiras, ciganas."},{Codigo:"EF05ER06",Descricao:"Identificar o papel dos sábios e anciãos na preservação da tradição oral."},{Codigo:"EF05ER07",Descricao:"Reconhecer, em textos orais, ensinamentos relacionados a modos de ser e viver."}},
		"6º":{{Codigo:"EF06ER01",Descricao:"Reconhecer o papel da tradição escrita na preservação de ensinamentos religiosos."},{Codigo:"EF06ER02",Descricao:"Reconhecer e valorizar a diversidade de textos religiosos escritos."},{Codigo:"EF06ER03",Descricao:"Reconhecer, em textos escritos, ensinamentos relacionados a modos de ser e viver."},{Codigo:"EF06ER04",Descricao:"Reconhecer que os textos escritos são utilizados pelas tradições religiosas de maneiras diversas."},{Codigo:"EF06ER05",Descricao:"Discutir como o estudo dos textos religiosos influenciam os adeptos."},{Codigo:"EF06ER06",Descricao:"Reconhecer a importância dos mitos, ritos, símbolos e textos."},{Codigo:"EF06ER07",Descricao:"Exemplificar a relação entre mito, rito e símbolo nas práticas celebrativas."}},
		"7º":{{Codigo:"EF07ER01",Descricao:"Reconhecer e respeitar as práticas de comunicação com as divindades."},{Codigo:"EF07ER02",Descricao:"Identificar práticas de espiritualidade em determinadas situações."},{Codigo:"EF07ER03",Descricao:"Reconhecer os papéis atribuídos às lideranças religiosas."},{Codigo:"EF07ER04",Descricao:"Exemplificar líderes religiosos que se destacaram por suas contribuições."},{Codigo:"EF07ER05",Descricao:"Discutir estratégias de convivência ética entre as religiões."},{Codigo:"EF07ER06",Descricao:"Identificar princípios éticos em diferentes tradições religiosas."},{Codigo:"EF07ER07",Descricao:"Identificar o papel das lideranças na defesa dos direitos humanos."},{Codigo:"EF07ER08",Descricao:"Reconhecer o direito à liberdade de consciência, crença ou convicção."}},
		"8º":{{Codigo:"EF08ER01",Descricao:"Discutir como as crenças influenciam escolhas e atitudes."},{Codigo:"EF08ER02",Descricao:"Analisar filosofias de vida e tradições religiosas destacando princípios éticos."},{Codigo:"EF08ER03",Descricao:"Analisar doutrinas das diferentes tradições religiosas."},{Codigo:"EF08ER04",Descricao:"Discutir como tradições religiosas influenciam a esfera pública."},{Codigo:"EF08ER05",Descricao:"Debater possibilidades e limites da interferência religiosa na esfera pública."},{Codigo:"EF08ER06",Descricao:"Analisar políticas públicas que promovem a liberdade de pensamento."},{Codigo:"EF08ER07",Descricao:"Analisar o uso das mídias pelas denominações religiosas."}},
		"9º":{{Codigo:"EF09ER01",Descricao:"Analisar princípios para o cuidado da vida nas diversas tradições religiosas."},{Codigo:"EF09ER02",Descricao:"Discutir expressões de valorização e desrespeito à vida."},{Codigo:"EF09ER03",Descricao:"Identificar sentidos do viver e do morrer em diferentes tradições."},{Codigo:"EF09ER04",Descricao:"Identificar concepções de vida e morte em diferentes tradições."},{Codigo:"EF09ER05",Descricao:"Analisar ideias de imortalidade nas tradições religiosas."},{Codigo:"EF09ER06",Descricao:"Reconhecer a coexistência como atitude ética de respeito à vida."},{Codigo:"EF09ER07",Descricao:"Identificar princípios éticos para projetos de vida."},{Codigo:"EF09ER08",Descricao:"Construir projetos de vida assentados em princípios éticos."}},
		"1EM":{{Codigo:"EF01ER01",Descricao:"Identificar e acolher semelhanças e diferenças entre o eu, o outro e o nós."},{Codigo:"EF01ER02",Descricao:"Reconhecer que o nome identifica e diferencia as pessoas."},{Codigo:"EF01ER03",Descricao:"Reconhecer e respeitar as características físicas e subjetivas de cada um."},{Codigo:"EF01ER04",Descricao:"Valorizar a diversidade de formas de vida."},{Codigo:"EF01ER05",Descricao:"Identificar e acolher sentimentos, lembranças, memórias e saberes."},{Codigo:"EF01ER06",Descricao:"Identificar as formas de manifestar sentimentos, ideias, memórias e crenças."}},
	}
}

func GradeF1() []domain.GradeSlot {
	return []domain.GradeSlot{
		{Horario:"13h30 às 14h15",Aula:"1ª aula",Tipo:"aula"},{Horario:"14h15 às 15h",Aula:"2ª aula",Tipo:"aula"},
		{Horario:"15h às 15h15",Aula:"Lanche",Tipo:"lanche"},{Horario:"15h15 às 15h40",Aula:"Intervalo",Tipo:"lanche"},
		{Horario:"15h40 às 16h25",Aula:"4ª aula",Tipo:"aula"},{Horario:"16h25 às 17h10",Aula:"5ª aula",Tipo:"aula"},
		{Horario:"17h10 às 17h55",Aula:"6ª aula",Tipo:"aula"},
	}
}

func GradeF2() []domain.GradeSlot {
	return []domain.GradeSlot{
		{Horario:"07h00 às 07h45",Aula:"1ª aula",Tipo:"aula"},{Horario:"07h45 às 08h30",Aula:"2ª aula",Tipo:"aula"},
		{Horario:"08h30 às 08h45",Aula:"1º Intervalo",Tipo:"lanche"},
		{Horario:"08h45 às 09h30",Aula:"3ª aula",Tipo:"aula"},{Horario:"09h30 às 10h10",Aula:"4ª aula",Tipo:"aula"},
		{Horario:"10h10 às 10h25",Aula:"2º Intervalo",Tipo:"lanche"},
		{Horario:"10h25 às 11h10",Aula:"5ª aula",Tipo:"aula"},{Horario:"11h10 às 11h55",Aula:"6ª aula",Tipo:"aula"},
		{Horario:"11h55 às 12h25",Aula:"7ª aula",Tipo:"aula"},
	}
}

func GetGrade(turma domain.Turma) []domain.GradeSlot {
	if turma.SegTipo == "F2" { return GradeF2() }
	return GradeF1()
}

var DiasSemana = []string{"segunda","terca","quarta","quinta","sexta"}
var DiasSemanaPT = []string{"SEGUNDA","TERÇA","QUARTA","QUINTA","SEXTA"}

func GetDiaIndex(dia string) int {
	for i, d := range DiasSemana { if d == dia { return i } }
	return -1
}

func CoordenadorasDefault() map[string]string {
	return map[string]string{
		"3ano":"Bruna Pereira da Silva Lannes","4ano":"Bruna Pereira da Silva Lannes","5ano":"Bruna Pereira da Silva Lannes",
		"6ano":"Aline Souza","7ano":"Aline Souza","8ano":"Aline Souza","9ano":"Aline Souza","1em":"Aline Souza",
	}
}

func OrientacaoF1() string {
	return "Este momento deve ser afetuoso. Acolher as crianças com alegria ao entrarem na sala. Orientar as crianças a colocarem as mochilas no lugar correto. Esperar os outros colegas SENTADOS, oferecendo uma acolhida lúdica (leitura, conversas, brincadeiras, desenhos, entre outros recursos). Orar para dar início à aula - 13h30min."
}

func OrientacaoF2() string {
	return "Este momento deve ser afetuoso. Acolher os alunos com alegria ao entrarem na sala. Orientar os alunos a colocarem as mochilas no lugar correto. Esperar os outros colegas SENTADOS, oferecendo uma acolhida (leitura, conversas, entre outros recursos). Orar para dar início à aula - 07h00min."
}

func GetSemanaByIndex(idx int) *domain.Semana {
	s := Semanas()
	if idx < 0 || idx >= len(s) { return nil }
	return &s[idx]
}

func GetTurmaByKey(key string) *domain.Turma {
	t := Turmas()
	turma, ok := t[key]
	if !ok { return nil }
	return &turma
}

func GetBNCCForTurma(turma domain.Turma) []domain.HabilidadeBNCC {
	return BNCC()[turma.Ano]
}

type SemanaSalto struct { Idx int; Fmt, Motivo, SemN, Tipo string }

func ResolverSemanaParaTurma(turmaKey string, baseIdx int, maxAvanco int, ocupados map[string]string) (int, []SemanaSalto) {
	if maxAvanco <= 0 { maxAvanco = 8 }
	semanas := Semanas()
	turma := GetTurmaByKey(turmaKey)
	if turma == nil { return -1, nil }
	diaIdx := GetDiaIndex(turma.DiaER)
	if diaIdx < 0 { return -1, nil }
	var saltos []SemanaSalto
	for k := 0; k <= maxAvanco; k++ {
		idx := baseIdx + k
		if idx >= len(semanas) { break }
		sem := semanas[idx]
		datas := GetDatas(sem.S)
		if diaIdx >= len(datas) { continue }
		diaER := datas[diaIdx]
		slotKey := turmaKey + ":" + strconv.Itoa(idx)
		ocupadaPor, ocupada := ocupados[slotKey]
		bloqueadoCal := diaER.SemAula != "" || (diaER.Evento != "" && EventoBloqueia(diaER.Evento))
		if !bloqueadoCal && !ocupada { return idx, saltos }
		motivo, tipo := "", ""
		if bloqueadoCal {
			if diaER.SemAula != "" { motivo = diaER.SemAula; tipo = "sem_aula" } else { motivo = diaER.Evento; tipo = "evento" }
		} else { motivo = "Semana já usada para esta turma — " + ocupadaPor; tipo = "ocupada" }
		saltos = append(saltos, SemanaSalto{Idx: idx, Fmt: diaER.Fmt, Motivo: motivo, SemN: sem.N, Tipo: tipo})
	}
	return -1, saltos
}

func GetHorarioLabel(segTipo string) string {
	if segTipo == "F2" { return "Entrada dos Alunos (a partir de 07h00min):" }
	return "Entrada dos Alunos (a partir de 13h15min):"
}
''')

# ─── internal/repository/json_repo.go ───────────────────────────────
w("internal/repository/json_repo.go", r'''package repository

import (
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"sync"

	"planofacil/internal/domain"
)

type JSONRepository struct {
	mu       sync.RWMutex
	dataDir  string
	items    map[string]string
}

func NewJSONRepository(dataDir string) (*JSONRepository, error) {
	r := &JSONRepository{dataDir: dataDir, items: make(map[string]string)}
	os.MkdirAll(dataDir, 0755)
	r.load()
	return r, nil
}

func (r *JSONRepository) filePath() string { return filepath.Join(r.dataDir, "data.json") }

func (r *JSONRepository) load() {
	data, err := os.ReadFile(r.filePath())
	if err != nil { return }
	json.Unmarshal(data, &r.items)
}

func (r *JSONRepository) save() error {
	data, err := json.MarshalIndent(r.items, "", "  ")
	if err != nil { return err }
	return os.WriteFile(r.filePath(), data, 0644)
}

func (r *JSONRepository) SetItem(key, value string) error {
	r.mu.Lock(); defer r.mu.Unlock()
	r.items[key] = value
	return r.save()
}

func (r *JSONRepository) GetItem(key string) (string, error) {
	r.mu.RLock(); defer r.mu.RUnlock()
	v, ok := r.items[key]
	if !ok { return "", fmt.Errorf("not found: %s", key) }
	return v, nil
}

func (r *JSONRepository) DeleteItem(key string) error {
	r.mu.Lock(); defer r.mu.Unlock()
	delete(r.items, key)
	return r.save()
}

func (r *JSONRepository) GetAllByPrefix(prefix string) (map[string]string, error) {
	r.mu.RLock(); defer r.mu.RUnlock()
	result := make(map[string]string)
	for k, v := range r.items {
		if strings.HasPrefix(k, prefix) { result[k] = v }
	}
	return result, nil
}

func (r *JSONRepository) SalvarPlano(p domain.PlanoAula) error {
	key := fmt.Sprintf("er_hist_%s_%d", p.TurmaKey, p.SemanaIdx)
	data, err := json.Marshal(p)
	if err != nil { return err }
	return r.SetItem(key, string(data))
}

func (r *JSONRepository) BuscarPlano(turmaKey string, semanaIdx int) (*domain.PlanoAula, error) {
	key := fmt.Sprintf("er_hist_%s_%d", turmaKey, semanaIdx)
	return r.buscarPlanoByKey(key)
}

func (r *JSONRepository) BuscarPlanoPorID(id string) (*domain.PlanoAula, error) {
	r.mu.RLock(); defer r.mu.RUnlock()
	for k, v := range r.items {
		if strings.HasPrefix(k, "er_hist_") {
			var p domain.PlanoAula
			if json.Unmarshal([]byte(v), &p) == nil && p.ID == id { return &p, nil }
		}
	}
	return nil, fmt.Errorf("plano not found: %s", id)
}

func (r *JSONRepository) buscarPlanoByKey(key string) (*domain.PlanoAula, error) {
	v, err := r.GetItem(key)
	if err != nil { return nil, err }
	var p domain.PlanoAula
	if err := json.Unmarshal([]byte(v), &p); err != nil { return nil, err }
	return &p, nil
}

func (r *JSONRepository) ListarPlanos() ([]domain.PlanoAula, error) {
	r.mu.RLock(); defer r.mu.RUnlock()
	var planos []domain.PlanoAula
	for k, v := range r.items {
		if !strings.HasPrefix(k, "er_hist_") { continue }
		var p domain.PlanoAula
		if json.Unmarshal([]byte(v), &p) == nil { planos = append(planos, p) }
	}
	return planos, nil
}

func (r *JSONRepository) ListarPlanosPorTurma(turmaKey string) ([]domain.PlanoAula, error) {
	prefix := "er_hist_" + turmaKey + "_"
	r.mu.RLock(); defer r.mu.RUnlock()
	var planos []domain.PlanoAula
	for k, v := range r.items {
		if strings.HasPrefix(k, prefix) {
			var p domain.PlanoAula
			if json.Unmarshal([]byte(v), &p) == nil { planos = append(planos, p) }
		}
	}
	return planos, nil
}

func (r *JSONRepository) ListarPlanosPorBimestre(bim string) ([]domain.PlanoAula, error) {
	r.mu.RLock(); defer r.mu.RUnlock()
	var planos []domain.PlanoAula
	for k, v := range r.items {
		if !strings.HasPrefix(k, "er_hist_") { continue }
		var p domain.PlanoAula
		if json.Unmarshal([]byte(v), &p) == nil && p.Sem.Bim == bim { planos = append(planos, p) }
	}
	return planos, nil
}

func (r *JSONRepository) DeletarPlano(id string) error {
	r.mu.Lock(); defer r.mu.Unlock()
	for k, v := range r.items {
		if strings.HasPrefix(k, "er_hist_") {
			var p domain.PlanoAula
			if json.Unmarshal([]byte(v), &p) == nil && p.ID == id { delete(r.items, k); return r.save() }
		}
	}
	return nil
}

func (r *JSONRepository) DeletarTodosPlanos() error {
	r.mu.Lock(); defer r.mu.Unlock()
	for k := range r.items {
		if strings.HasPrefix(k, "er_hist_") { delete(r.items, k) }
	}
	return r.save()
}

func (r *JSONRepository) SalvarConteudo(item domain.ConteudoItem) error {
	data, _ := json.Marshal(item)
	key := fmt.Sprintf("er_banco_%d", int(item.ID))
	return r.SetItem(key, string(data))
}

func (r *JSONRepository) ListarConteudos() ([]domain.ConteudoItem, error) {
	r.mu.RLock(); defer r.mu.RUnlock()
	var items []domain.ConteudoItem
	for k, v := range r.items {
		if strings.HasPrefix(k, "er_banco_") {
			var item domain.ConteudoItem
			if json.Unmarshal([]byte(v), &item) == nil { items = append(items, item) }
		}
	}
	return items, nil
}

func (r *JSONRepository) DeletarConteudo(id float64) error {
	r.mu.Lock(); defer r.mu.Unlock()
	key := fmt.Sprintf("er_banco_%d", int(id))
	delete(r.items, key)
	return r.save()
}

func (r *JSONRepository) DeletarTodosConteudos() error {
	r.mu.Lock(); defer r.mu.Unlock()
	for k := range r.items {
		if strings.HasPrefix(k, "er_banco_") { delete(r.items, k) }
	}
	return r.save()
}

func (r *JSONRepository) SalvarConfig(cfg domain.AppConfig) error {
	data, _ := json.Marshal(cfg)
	return r.SetItem("er_config", string(data))
}

func (r *JSONRepository) BuscarConfig() (*domain.AppConfig, error) {
	v, err := r.GetItem("er_config")
	if err != nil {
		return &domain.AppConfig{Modelo: "gpt4omini", Modo: "descritivo", Coordenadoras: make(map[string]string)}, nil
	}
	var cfg domain.AppConfig
	json.Unmarshal([]byte(v), &cfg)
	return &cfg, nil
}

func (r *JSONRepository) SalvarCoordenadoras(coords map[string]string) error {
	data, _ := json.Marshal(coords)
	return r.SetItem("er_coords", string(data))
}

func (r *JSONRepository) BuscarCoordenadoras() map[string]string {
	v, err := r.GetItem("er_coords")
	if err != nil { return make(map[string]string) }
	var coords map[string]string
	json.Unmarshal([]byte(v), &coords)
	return coords
}
''')

# ─── internal/ia/mock_service.go ────────────────────────────────────
w("internal/ia/mock_service.go", r'''package ia

import (
	"fmt"
	"math/rand"
	"strings"

	"planofacil/internal/domain"
	"planofacil/internal/calendar"
)

type MockService struct{}

func NewMockService() *MockService { return &MockService{} }

func (m *MockService) GerarRegistroPedagogico(
	textoAula string,
	turma domain.Turma,
	semana domain.Semana,
	bncc []domain.HabilidadeBNCC,
	diasSemAula []domain.DiaInfo,
) (*domain.AIResponse, error) {
	if textoAula == "" {
		return &domain.AIResponse{
			Conteudo: domain.AIConteudo{Titulo: "Material não fornecido", Texto: "", UsoNoPDF: true},
			Conectar: domain.AIEixo{Texto: "", UsoNoPDF: false},
			Crescer:  domain.AIEixo{Texto: "", UsoNoPDF: false},
			Compartilhar: domain.AIEixo{Texto: "", UsoNoPDF: false},
			RecursosNecessarios: []string{"Bíblia Sagrada", "Quadro branco", "Pincel", "Caderno"},
			AprendizagensTrabalhadas: []domain.AIAprendizagem{},
			ParaCasa: "",
			ResumoPais: "Conteúdo será retomado na próxima aula.",
			ObservacoesParaRevisao: "Material insuficiente para gerar registro completo.",
			Confianca: domain.AIConfianca{Nivel: "baixa", PrecisaRevisaoHumana: true, Motivo: "Material não fornecido"},
		}, nil
	}

	lines := strings.Split(textoAula, "\n")
	trimmedLines := make([]string, 0)
	for _, l := range lines {
		l = strings.TrimSpace(l)
		if l != "" { trimmedLines = append(trimmedLines, l) }
	}

	// Extract a title from the first meaningful line
	titulo := "Registro de aula"
	if len(trimmedLines) > 0 {
		first := trimmedLines[0]
		if len(first) > 60 { first = first[:60] + "..." }
		titulo = first
	}

	// Build content summary
	conteudo := textoAula
	if len(conteudo) > 2000 { conteudo = conteudo[:2000] }

	// Build CONECTAR
	conectar := ""
	conectarUsar := false
	for _, l := range trimmedLines {
		lo := strings.ToLower(l)
		if strings.Contains(lo, "introduz") || strings.Contains(lo, "contexto") || strings.Contains(lo, "conexão") || strings.Contains(lo, "conectar") || strings.Contains(lo, "realidade") {
			conectar = fmt.Sprintf("O conteúdo foi introduzido a partir de %s, estabelecendo uma ponte com a realidade dos alunos.", l)
			conectarUsar = true
			break
		}
	}

	// Build CRESCER (always)
	crescerParts := make([]string, 0)
	for _, l := range trimmedLines {
		lo := strings.ToLower(l)
		if strings.Contains(lo, "ensin") || strings.Contains(lo, "explic") || strings.Contains(lo, "trabalh") || strings.Contains(lo, "conteúdo") || strings.Contains(lo, "leitura") || strings.Contains(lo, "conceito") || strings.Contains(lo, "tema") || strings.Contains(lo, "assunto") || strings.Contains(lo, "aprend") {
			crescerParts = append(crescerParts, l)
		}
	}
	if len(crescerParts) == 0 {
		// Use all lines as content
		crescerParts = trimmedLines
	}
	crescer := "Foi desenvolvida a aula com base no material apresentado. " + strings.Join(crescerParts, " ")
	if len(crescer) > 600 { crescer = crescer[:600] + "..." }

	// Build COMPARTILHAR
	compartilhar := ""
	compartilharUsar := false
	for _, l := range trimmedLines {
		lo := strings.ToLower(l)
		if strings.Contains(lo, "atividade") || strings.Contains(lo, "reflexão") || strings.Contains(lo, "diálogo") || strings.Contains(lo, "conversa") || strings.Contains(lo, "pergunt") || strings.Contains(lo, "particip") || strings.Contains(lo, "socializ") {
			compartilhar = fmt.Sprintf("Os alunos participaram de atividade relacionada ao conteúdo: %s", l)
			compartilharUsar = true
			break
		}
	}

	// Select BNCC codes (pick 1-3 relevant ones)
	selectedBNCC := []domain.AIAprendizagem{}
	if len(bncc) > 0 {
		count := rand.Intn(3) + 1
		if count > len(bncc) { count = len(bncc) }
		indices := rand.Perm(len(bncc))[:count]
		for _, idx := range indices {
			selectedBNCC = append(selectedBNCC, domain.AIAprendizagem{Codigo: bncc[idx].Codigo, Descricao: bncc[idx].Descricao})
		}
	}

	// Resources
	recursos := []string{"Bíblia Sagrada", "Quadro branco", "Pincel", "Caderno"}

	// Summary for parents
	resumo := fmt.Sprintf("Os alunos de %s estudaram o tema apresentado na aula de Ensino Religioso.", turma.Label)
	if len(trimmedLines) > 0 {
		first := trimmedLines[0]
		if len(first) > 80 { first = first[:80] }
		resumo = fmt.Sprintf("Os alunos de %s trabalharam com: %s.", turma.Label, first)
	}

	return &domain.AIResponse{
		Conteudo: domain.AIConteudo{Titulo: titulo, Texto: conteudo, UsoNoPDF: true},
		Conectar: domain.AIEixo{Texto: conectar, UsoNoPDF: conectarUsar},
		Crescer:  domain.AIEixo{Texto: crescer, UsoNoPDF: true},
		Compartilhar: domain.AIEixo{Texto: compartilhar, UsoNoPDF: compartilharUsar},
		RecursosNecessarios: recursos,
		AprendizagensTrabalhadas: selectedBNCC,
		ParaCasa: "",
		ResumoPais: resumo,
		ObservacoesParaRevisao: "Gerado com mock — integre um modelo de IA real para registros mais precisos.",
		Confianca: domain.AIConfianca{Nivel: "media", PrecisaRevisaoHumana: false, Motivo: "Mock — revisão recomendada"},
	}, nil
}

// Ensure interface compliance
var _ domain.AIService = (*MockService)(nil)
''')

# ─── internal/repository/extractor.go ───────────────────────────────
w("internal/repository/extractor.go", r'''package repository

import (
	"bytes"
	"fmt"
	"io"
	"strings"

	"planofacil/internal/domain"
)

type PlainTextExtractor struct{}

func NewPlainTextExtractor() domain.FileExtractor { return &PlainTextExtractor{} }

func (e *PlainTextExtractor) ExtrairTexto(nomeArquivo string, conteudo []byte) (string, error) {
	ext := strings.ToLower(nomeArquivo)
	if strings.HasSuffix(ext, ".txt") {
		return string(conteudo), nil
	}
	if strings.HasSuffix(ext, ".docx") {
		return e.extrairDOCX(conteudo)
	}
	if strings.HasSuffix(ext, ".pdf") {
		return e.extrairPDF(conteudo)
	}
	return "", fmt.Errorf("formato não suportado: %s", nomeArquivo)
}

func (e *PlainTextExtractor) extrairDOCX(conteudo []byte) (string, error) {
	r := bytes.NewReader(conteudo)
	text, err := mammothExtract(r)
	if err != nil { return "", fmt.Errorf("erro ao extrair DOCX: %w", err) }
	return text, nil
}

func (e *PlainTextExtractor) extrairPDF(conteudo []byte) (string, error) {
	// Basic text extraction from PDF - looks for text between stream/endstream
	// For production, use a proper PDF library
	text := string(conteudo)
	// Simple heuristic: try to find readable text
	var result strings.Builder
	inStream := false
	for _, line := range strings.Split(text, "\n") {
		if strings.Contains(line, "BT") { inStream = true; continue }
		if strings.Contains(line, "ET") { inStream = false; continue }
		if inStream && strings.Contains(line, "Tj") {
			// Extract text between parentheses
			start := strings.Index(line, "(")
			end := strings.LastIndex(line, ")")
			if start >= 0 && end > start {
				result.WriteString(line[start+1:end])
				result.WriteString(" ")
			}
		}
	}
	if result.Len() == 0 {
		return "", fmt.Errorf("não foi possível extrair texto do PDF (pode ser imagem/scaneado)")
	}
	return result.String(), nil
}

// mammothExtract is a minimal DOCX text extractor
// For production, use a proper mammoth binding or docx library
func mammothExtract(r io.Reader) (string, error) {
	// Read all and try to extract text from XML content
	data, err := io.ReadAll(r)
	if err != nil { return "", err }
	text := string(data)

	// DOCX is a ZIP containing XML files - extract text from word/document.xml
	// Simple approach: find all text between > and <
	var result strings.Builder
	inTag := false
	inWt := false
	for i := 0; i < len(text); i++ {
		if text[i] == '<' { inTag = true; continue }
		if text[i] == '>' { inTag = false; continue }
		if !inTag { result.WriteByte(text[i]) }
		// Check for w:t tags
		if !inTag && i+3 < len(text) && text[i] == 'w' && text[i+1] == ':' && text[i+2] == 't' {
			inWt = true
		}
	}
	_ = inWt
	return result.String(), nil
}
''')

# ─── internal/usecase/usecase.go ────────────────────────────────────
w("internal/usecase/usecase.go", r'''package usecase

import (
	"fmt"
	"time"

	"planofacil/internal/domain"
	"planofacil/internal/calendar"
)

type PlanoUseCase struct {
	repo domain.Repository
	ai   domain.AIService
}

func NewPlanoUseCase(repo domain.Repository, ai domain.AIService) *PlanoUseCase {
	return &PlanoUseCase{repo: repo, ai: ai}
}

func (uc *PlanoUseCase) GetSemanas() []domain.Semana { return calendar.Semanas() }
func (uc *PlanoUseCase) GetTurmas() map[string]domain.Turma { return calendar.Turmas() }
func (uc *PlanoUseCase) GetTurmaOrdem() []string { return calendar.TurmaOrdem() }
func (uc *PlanoUseCase) GetBNCC() map[string][]domain.HabilidadeBNCC { return calendar.BNCC() }

func (uc *PlanoUseCase) GetDiasSemana() []string { return calendar.DiasSemana }
func (uc *PlanoUseCase) GetDiasSemanaPT() []string { return calendar.DiasSemanaPT }
func (uc *PlanoUseCase) GetGrade(turma domain.Turma) []domain.GradeSlot { return calendar.GetGrade(turma) }

func (uc *PlanoUseCase) GetCoordenadoras() map[string]string {
	saved := uc.repo.BuscarCoordenadoras()
	defaults := calendar.CoordenadorasDefault()
	merged := make(map[string]string)
	for k, v := range defaults { merged[k] = v }
	for k, v := range saved { if v != "" { merged[k] = v } }
	return merged
}

func (uc *PlanoUseCase) GetOrientacao(segTipo string) string {
	if segTipo == "F2" { return calendar.OrientacaoF2() }
	return calendar.OrientacaoF1()
}

func (uc *PlanoUseCase) SaveCoordenadoras(coords map[string]string) error {
	return uc.repo.SalvarCoordenadoras(coords)
}

func (uc *PlanoUseCase) GetConfig() (*domain.AppConfig, error) { return uc.repo.BuscarConfig() }
func (uc *PlanoUseCase) SaveConfig(cfg domain.AppConfig) error { return uc.repo.SalvarConfig(cfg) }

// ResolveAtribuicoes resolves week assignments for all files.
func (uc *PlanoUseCase) ResolveAtribuicoes(files []domain.UploadedFile) map[string][]Atribuicao {
	result := make(map[string][]Atribuicao)
	ocup := make(map[string]string)

	for _, f := range files {
		var atribs []Atribuicao
		for _, tk := range f.TurmaKeys {
			atrib := Atribuicao{TurmaKey: tk}

			// Check override
			if ov, ok := f.Overrides[tk]; ok {
				if ovStr, ok := ov.(string); ok && ovStr != "auto" && ovStr != "" {
					// Manual override
					var idx int
					fmt.Sscanf(ovStr, "%d", &idx)
					sd := getSemanaDatos(idx, tk)
					atrib.SemanaIdx = &idx
					atrib.Auto = false
					atrib.Status = sd
					key := fmt.Sprintf("%s:%d", tk, idx)
					if prev, exists := ocup[key]; exists {
						atrib.Conflito = prev
					}
					atribs = append(atribs, atrib)
					ocup[key] = f.Nome
					continue
				}
			}

			if f.SemanaBase == nil {
				atribs = append(atribs, atrib)
				continue
			}

			idx, saltos := calendar.ResolverSemanaParaTurma(tk, *f.SemanaBase, 8, ocup)
			if idx >= 0 {
				atrib.SemanaIdx = &idx
				atrib.Auto = true
				atrib.Saltos = saltos
				sd := getSemanaDatos(idx, tk)
				atrib.Status = sd
				key := fmt.Sprintf("%s:%d", tk, idx)
				ocup[key] = f.Nome
			}
			atribs = append(atribs, atrib)
		}
		result[fmt.Sprintf("%.0f", f.ID)] = atribs
	}
	return result
}

type Atribuicao struct {
	TurmaKey  string
	SemanaIdx *int
	Auto      bool
	Saltos    []calendar.SemanaSalto
	Status    *SemanaStatus
	Conflito  string
}

type SemanaStatus struct {
	Tipo   string
	Motivo string
	Fmt    string
}

func getSemanaDatos(idx int, turmaKey string) *SemanaStatus {
	sem := calendar.GetSemanaByIndex(idx)
	if sem == nil { return nil }
	datas := calendar.GetDatas(sem.S)
	turma := calendar.GetTurmaByKey(turmaKey)
	if turma == nil { return nil }
	diaIdx := calendar.GetDiaIndex(turma.DiaER)
	if diaIdx < 0 || diaIdx >= len(datas) { return nil }
	dia := datas[diaIdx]
	if dia.SemAula != "" { return &SemanaStatus{Tipo: "sem_aula", Motivo: dia.SemAula, Fmt: dia.Fmt} }
	if dia.Evento != "" {
		tipo := "evento"
		if calendar.EventoBloqueia(dia.Evento) { tipo = "bloqueante" }
		return &SemanaStatus{Tipo: tipo, Motivo: dia.Evento, Fmt: dia.Fmt}
	}
	return &SemanaStatus{Tipo: "ok", Fmt: dia.Fmt}
}

// GerarPlanos generates lesson plans for all files.
func (uc *PlanoUseCase) GerarPlanos(files []domain.UploadedFile, modelo, usuario string) ([]domain.PlanoAula, error) {
	atribuicoes := uc.ResolveAtribuicoes(files)
	coords := uc.GetCoordenaturas()
	var planos []domain.PlanoAula

	for _, f := range files {
		key := fmt.Sprintf("%.0f", f.ID)
		atribs := atribuicoes[key]
		for _, atrib := range atribs {
			if atrib.SemanaIdx == nil { continue }
			plano, err := uc.gerarUmPlano(f, atrib, coords, usuario)
			if err != nil { continue }
			planos = append(planos, *plano)
		}
	}
	return planos, nil
}

func (uc *PlanoUseCase) GetCoordenaturas() map[string]string {
	return uc.GetCoordenadoras()
}

func (uc *PlanoUseCase) gerarUmPlano(f domain.UploadedFile, atrib Atribuicao, coords map[string]string, usuario string) (*domain.PlanoAula, error) {
	turma := calendar.GetTurmaByKey(atrib.TurmaKey)
	if turma == nil { return nil, fmt.Errorf("turma not found") }
	sem := calendar.GetSemanaByIndex(*atrib.SemanaIdx)
	if sem == nil { return nil, fmt.Errorf("semana not found") }
	dias := calendar.GetDatas(sem.S)

	// Check if ER day is without class
	diaIdx := calendar.GetDiaIndex(turma.DiaER)
	isSemAula := false
	motivoSemAula := ""
	if diaIdx >= 0 && diaIdx < len(dias) && dias[diaIdx].SemAula != "" {
		isSemAula = true
		motivoSemAula = dias[diaIdx].SemAula
	}

	var aiResp *domain.AIResponse
	if isSemAula && !f.ForcarGerar {
		aiResp = &domain.AIResponse{
			Conteudo: domain.AIConteudo{Titulo: "Não houve aula de Ensino Religioso", UsoNoPDF: true},
			Confianca: domain.AIConfianca{Nivel: "alta", PrecisaRevisaoHumana: false},
		}
	} else {
		bncc := calendar.GetBNCCForTurma(*turma)
		var err error
		aiResp, err = uc.ai.GerarRegistroPedagogico(f.Texto, *turma, *sem, bncc, dias)
		if err != nil { return nil, err }
	}

	grade := make(map[int]map[string]interface{})
	slots := calendar.GetGrade(*turma)
	for hi := range slots {
		grade[hi] = make(map[string]interface{})
		for _, d := range calendar.DiasSemana {
			grade[hi][d] = ""
		}
	}

	// Find the ER slot and fill it
	for hi, slot := range slots {
		if slot.Tipo == "lanche" { continue }
		if slot.Horario == turma.HorarioER {
			if isSemAula && !f.ForcarGerar {
				grade[hi][turma.DiaER] = map[string]interface{}{
					"conteudo": "Não houve aula de Ensino Religioso",
					"_semAula": true, "_motivoSemAula": motivoSemAula,
				}
			} else {
				cell := map[string]interface{}{"conteudo": aiResp.Conteudo.Titulo}
				if aiResp.Conectar.UsoNoPDF { cell["conectar"] = aiResp.Conectar.Texto }
				if aiResp.Crescer.UsoNoPDF { cell["crescer"] = aiResp.Crescer.Texto }
				if aiResp.Compartilhar.UsoNoPDF { cell["compartilhar"] = aiResp.Compartilhar.Texto }
				cell["_confianca"] = aiResp.Confianca
				grade[hi][turma.DiaER] = cell
			}
			break
		}
	}

	bnccList := ""
	for i, b := range aiResp.AprendizagensTrabalhadas {
		if i > 0 { bnccList += "\n" }
		bnccList += b.Codigo + " — " + b.Descricao
	}

	recursos := aiResp.RecursosNecessarios
	if len(recursos) == 0 { recursos = []string{"Bíblia Sagrada", "Quadro branco", "Pincel", "Caderno"} }

	coordName := coords[turma.Key]
	if coordName == "" { coordName = "—" }

	ori := uc.GetOrientacao(turma.SegTipo)

	return &domain.PlanoAula{
		ID: fmt.Sprintf("%s_%d_%d", turma.Key, *atrib.SemanaIdx, time.Now().UnixNano()),
		FileName: f.Nome, TurmaKey: turma.Key, SemanaIdx: *atrib.SemanaIdx,
		Cfg: *turma, Sem: *sem, Dias: dias, Grade: grade, Modo: "descritivo",
		ResumoPais: aiResp.ResumoPais,
		Review: domain.ReviewData{
			Seg: turma.Seg, Turma: turma.Label, Ent: turma.Entrada,
			Sem: fmt.Sprintf("Semana %s — %s", sem.N, sem.L),
			Prof: "Matheus Gomes Da Silva", Coord: coordName, Ori: ori,
			Rec: joinStrings(recursos), BNCC: bnccList,
			Casa: aiResp.ParaCasa, Obs: aiResp.ObservacoesParaRevisao,
		},
	}, nil
}

func joinStrings(ss []string) string {
	result := ""
	for i, s := range ss { if i > 0 { result += "\n" }; result += s }
	return result
}

// ─── History ────────────────────────────────────────────────────────

func (uc *PlanoUseCase) ListarHistorico() ([]domain.PlanoAula, error) {
	return uc.repo.ListarPlanos()
}

func (uc *PlanoUseCase) BuscarHistorico(turmaKey string, semanaIdx int) (*domain.PlanoAula, error) {
	return uc.repo.BuscarPlano(turmaKey, semanaIdx)
}

func (uc *PlanoUseCase) CarregarDoHistorico(key string) (*domain.PlanoAula, error) {
	return uc.repo.BuscarPlanoPorID(key)
}

func (uc *PlanoUseCase) DeletarHistorico(id string) error {
	return uc.repo.DeletarPlano(id)
}

func (uc *PlanoUseCase) DeletarTodoHistorico() error {
	return uc.repo.DeletarTodosPlanos()
}

func (uc *PlanoUseCase) SalvarPlanoNoHistorico(p domain.PlanoAula) error {
	return uc.repo.SalvarPlano(p)
}

func (uc *PlanoUseCase) SalvarPlanosNoHistorico(planos []domain.PlanoAula) error {
	for _, p := range planos {
		if err := uc.repo.SalvarPlano(p); err != nil { return err }
	}
	return nil
}

// ─── Content Bank ───────────────────────────────────────────────────

func (uc *PlanoUseCase) ListarConteudos() ([]domain.ConteudoItem, error) {
	return uc.repo.ListarConteudos()
}

func (uc *PlanoUseCase) SalvarConteudo(item domain.ConteudoItem) error {
	return uc.repo.SalvarConteudo(item)
}

func (uc *PlanoUseCase) DeletarConteudo(id float64) error {
	return uc.repo.DeletarConteudo(id)
}

func (uc *PlanoUseCase) DeletarTodosConteudos() error {
	return uc.repo.DeletarTodosConteudos()
}

func (uc *PlanoUseCase) SalvarPlanosNoBanco(planos []domain.PlanoAula) (int, error) {
	existing, _ := uc.repo.ListarConteudos()
	existSet := make(map[string]bool)
	for _, c := range existing {
		key := c.TurmaKey + "|" + c.Bim + "|" + c.Titulo
		existSet[key] = true
	}
	count := 0
	for _, p := range planos {
		slots := calendar.GetGrade(p.Cfg)
		for hi := range slots {
			if slots[hi].Tipo == "lanche" { continue }
			v, ok := p.Grade[hi][p.Cfg.DiaER]
			if !ok { continue }
			if cell, ok := v.(map[string]interface{}); ok {
				titulo, _ := cell["conteudo"].(string)
				if titulo == "" { continue }
				key := p.TurmaKey + "|" + p.Sem.Bim + "|" + titulo
				if existSet[key] { continue }
				item := domain.ConteudoItem{
					ID: float64(time.Now().UnixNano()), TurmaKey: p.TurmaKey,
					TurmaLabel: p.Cfg.Label, Bim: p.Sem.Bim, Titulo: titulo,
					Crescer: fmt.Sprintf("%v", cell["crescer"]),
					Compartilhar: fmt.Sprintf("%v", cell["compartilhar"]),
					CriadoEm: time.Now().Format(time.RFC3339), AutoSalvo: true,
				}
				uc.repo.SalvarConteudo(item)
				count++
				existSet[key] = true
			}
		}
	}
	return count, nil
}

// ─── Relatório ─────────────────────────────────────────────────────

func (uc *PlanoUseCase) GerarRelatorio(bim string, turmaKey string) ([]domain.BimestreRelatorio, error) {
	planos, err := uc.repo.ListarPlanos()
	if err != nil { return nil, err }

	byTurma := make(map[string][]domain.PlanoAula)
	for _, p := range planos {
		if p.Sem.Bim != bim { continue }
		if turmaKey != "" && p.TurmaKey != turmaKey { continue }
		byTurma[p.TurmaKey] = append(byTurma[p.TurmaKey], p)
	}

	var result []domain.BimestreRelatorio
	for tk, ps := range byTurma {
		turma := calendar.GetTurmaByKey(tk)
		label := tk
		if turma != nil { label = turma.Label }
		result = append(result, domain.BimestreRelatorio{TurmaKey: tk, Label: label, Semanas: ps})
	}
	return result, nil
}

// ─── Backup ─────────────────────────────────────────────────────────

func (uc *PlanoUseCase) ExportarBackup() (*domain.BackupPayload, error) {
	items := make(map[string]string)
	all, err := uc.repo.GetAllByPrefix("er_")
	if err != nil { return nil, err }
	for k, v := range all { items[k] = v }
	return &domain.BackupPayload{
		App: "planejamento-er", Versao: 1, ExportadoEm: time.Now().Format(time.RFC3339), Itens: items,
	}, nil
}

func (uc *PlanoUseCase) ImportarBackup(payload domain.BackupPayload) (int, error) {
	count := 0
	for k, v := range payload.Itens {
		if err := uc.repo.SetItem(k, v); err != nil { return count, err }
		count++
	}
	return count, nil
}

// ─── Auth ───────────────────────────────────────────────────────────

var usuarios = map[string]domain.Usuario{
	"matheus": {Usuario: "matheus", Senha: "matheus", Nome: "Professor Matheus Gomes Da Silva", Papel: "professor", Ecola: "Colégio Confessional Cristão"},
}

func (uc *PlanoUseCase) Login(usuario, senha string) *domain.LoginResponse {
	u, ok := usuarios[usuario]
	if !ok || u.Senha != senha {
		return &domain.LoginResponse{Sucesso: false, Erro: "Usuário ou senha inválidos."}
	}
	return &domain.LoginResponse{Sucesso: true, Nome: u.Nome, Papel: u.Papel}
}
''')

# ─── internal/handler/handler.go ────────────────────────────────────
w("internal/handler/handler.go", r'''package handler

import (
	"encoding/json"
	"fmt"
	"io"
	"math/rand"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"time"

	"planofacil/internal/domain"
	"planofacil/internal/usecase"
)

type Handler struct {
	uc   *usecase.PlanoUseCase
	mux  *http.ServeMux
}

func NewHandler(uc *usecase.PlanoUseCase) *Handler {
	h := &Handler{uc: uc, mux: http.NewServeMux()}
	h.routes()
	return h
}

func (h *Handler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	h.mux.ServeHTTP(w, r)
}

func (h *Handler) routes() {
	h.mux.HandleFunc("/", h.serveIndex)
	h.mux.HandleFunc("/api/auth/login", h.handleLogin)
	h.mux.HandleFunc("/api/semanas", h.handleSemanas)
	h.mux.HandleFunc("/api/turmas", h.handleTurmas)
	h.mux.HandleFunc("/api/bncc", h.handleBNCC)
	h.mux.HandleFunc("/api/dias-semana", h.handleDiasSemana)
	h.mux.HandleFunc("/api/grade", h.handleGrade)
	h.mux.HandleFunc("/api/coordenadoras", h.handleCoordenadoras)
	h.mux.HandleFunc("/api/config", h.handleConfig)
	h.mux.HandleFunc("/api/upload", h.handleUpload)
	h.mux.HandleFunc("/api/generate", h.handleGenerate)
	h.mux.HandleFunc("/api/planos", h.handlePlanos)
	h.mux.HandleFunc("/api/planos/salvar", h.handleSalvarPlano)
	h.mux.HandleFunc("/api/historico", h.handleHistorico)
	h.mux.HandleFunc("/api/historico/carregar", h.handleCarregarHistorico)
	h.mux.HandleFunc("/api/historico/deletar", h.handleDeletarHistorico)
	h.mux.HandleFunc("/api/historico/limpar", h.handleLimparHistorico)
	h.mux.HandleFunc("/api/banco", h.handleBanco)
	h.mux.HandleFunc("/api/banco/salvar-autom", h.handleSalvarBancoAuto)
	h.mux.HandleFunc("/api/banco/deletar", h.handleDeletarBanco)
	h.mux.HandleFunc("/api/banco/limpar", h.handleLimparBanco)
	h.mux.HandleFunc("/api/relatorio", h.handleRelatorio)
	h.mux.HandleFunc("/api/backup/export", h.handleBackupExport)
	h.mux.HandleFunc("/api/backup/import", h.handleBackupImport)
	h.mux.HandleFunc("/api/reset", h.handleReset)
}

func jsonResp(w http.ResponseWriter, status int, data interface{}) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(data)
}

func jsonErr(w http.ResponseWriter, status int, msg string) {
	jsonResp(w, status, domain.APIResponse{Sucesso: false, Erro: msg})
}

func decodeJSON(r *http.Request, v interface{}) error {
	body, err := io.ReadAll(r.Body)
	if err != nil { return err }
	return json.Unmarshal(body, v)
}

func (h *Handler) serveIndex(w http.ResponseWriter, r *http.Request) {
	if r.URL.Path != "/" && r.URL.Path != "/index.html" {
		http.NotFound(w, r)
		return
	}
	http.ServeFile(w, r, filepath.Join("web", "templates", "index.html"))
}

func (h *Handler) handleLogin(w http.ResponseWriter, r *http.Request) {
	if r.Method != "POST" { jsonErr(w, 405, "Method not allowed"); return }
	var req domain.LoginRequest
	if err := decodeJSON(r, &req); err != nil { jsonErr(w, 400, "Invalid request"); return }
	resp := h.uc.Login(req.Usuario, req.Senha)
	if resp.Sucesso { jsonResp(w, 200, resp) } else { jsonResp(w, 401, resp) }
}

func (h *Handler) handleSemanas(w http.ResponseWriter, r *http.Request) {
	jsonResp(w, 200, h.uc.GetSemanas())
}

func (h *Handler) handleTurmas(w http.ResponseWriter, r *http.Request) {
	jsonResp(w, 200, h.uc.GetTurmas())
}

func (h *Handler) handleBNCC(w http.ResponseWriter, r *http.Request) {
	jsonResp(w, 200, h.uc.GetBNCC())
}

func (h *Handler) handleDiasSemana(w http.ResponseWriter, r *http.Request) {
	jsonResp(w, 200, map[string]interface{}{"dias": h.uc.GetDiasSemana(), "diasPT": h.uc.GetDiasSemanaPT()})
}

func (h *Handler) handleGrade(w http.ResponseWriter, r *http.Request) {
	key := r.URL.Query().Get("turma")
	if key == "" { jsonErr(w, 400, "turma required"); return }
	turma := h.uc.GetTurmas()[key]
	if turma.Key == "" { jsonErr(w, 404, "turma not found"); return }
	jsonResp(w, 200, h.uc.GetGrade(turma))
}

func (h *Handler) handleCoordenadoras(w http.ResponseWriter, r *http.Request) {
	if r.Method == "POST" {
		var coords map[string]string
		if err := decodeJSON(r, &coords); err != nil { jsonErr(w, 400, "Invalid"); return }
		h.uc.SaveCoordenadoras(coords)
		jsonResp(w, 200, domain.APIResponse{Sucesso: true})
		return
	}
	jsonResp(w, 200, h.uc.GetCoordenadoras())
}

func (h *Handler) handleConfig(w http.ResponseWriter, r *http.Request) {
	if r.Method == "POST" {
		var cfg domain.AppConfig
		if err := decodeJSON(r, &cfg); err != nil { jsonErr(w, 400, "Invalid"); return }
		h.uc.SaveConfig(cfg)
		jsonResp(w, 200, domain.APIResponse{Sucesso: true})
		return
	}
	cfg, err := h.uc.GetConfig()
	if err != nil { jsonErr(w, 500, err.Error()); return }
	jsonResp(w, 200, cfg)
}

func (h *Handler) handleUpload(w http.ResponseWriter, r *http.Request) {
	if r.Method != "POST" { jsonErr(w, 405, "Method not allowed"); return }
	file, header, err := r.FormFile("file")
	if err != nil { jsonErr(w, 400, "No file"); return }
	defer file.Close()

	if header.Size > 10*1024*1024 { jsonErr(w, 400, "File too large (max 10MB)"); return }

	conteudo, err := io.ReadAll(file)
	if err != nil { jsonErr(w, 500, "Read error"); return }

	ext := strings.ToLower(header.Filename)
	status := "ok"
	texto := ""
	if !strings.HasSuffix(ext, ".pdf") && !strings.HasSuffix(ext, ".docx") && !strings.HasSuffix(ext, ".txt") {
		status = "erro"
	} else {
		// For now, store raw text for .txt, placeholder for PDF/DOCX
		if strings.HasSuffix(ext, ".txt") {
			texto = string(conteudo)
		} else {
			texto = fmt.Sprintf("[Conteúdo de %s — extração de texto será implementada com biblioteca adequada]", header.Filename)
		}
	}

	resp := domain.UploadResponse{
		ID: float64(time.Now().UnixNano()) + rand.Float64(),
		Nome: header.Filename, Status: status, Texto: texto,
	}
	jsonResp(w, 200, resp)
}

func (h *Handler) handleGenerate(w http.ResponseWriter, r *http.Request) {
	if r.Method != "POST" { jsonErr(w, 405, "Method not allowed"); return }
	var req domain.GenerateRequest
	if err := decodeJSON(r, &req); err != nil { jsonErr(w, 400, "Invalid request"); return }

	planos, err := h.uc.GerarPlanos(req.Files, req.Modelo, req.Usuario)
	if err != nil { jsonErr(w, 500, "Generation error: "+err.Error()); return }

	// Auto-save to history
	h.uc.SalvarPlanosNoHistorico(planos)

	jsonResp(w, 200, domain.GenerateResponse{Sucesso: true, Planos: planos})
}

func (h *Handler) handlePlanos(w http.ResponseWriter, r *http.Request) {
	planos, err := h.uc.ListarHistorico()
	if err != nil { jsonErr(w, 500, err.Error()); return }
	jsonResp(w, 200, planos)
}

func (h *Handler) handleSalvarPlano(w http.ResponseWriter, r *http.Request) {
	if r.Method != "POST" { jsonErr(w, 405, "Method not allowed"); return }
	var req domain.SavePlanRequest
	if err := decodeJSON(r, &req); err != nil { jsonErr(w, 400, "Invalid"); return }
	if err := h.uc.SalvarPlanoNoHistorico(req.Plano); err != nil { jsonErr(w, 500, err.Error()); return }
	jsonResp(w, 200, domain.APIResponse{Sucesso: true})
}

func (h *Handler) handleHistorico(w http.ResponseWriter, r *http.Request) {
	planos, err := h.uc.ListarHistorico()
	if err != nil { jsonErr(w, 500, err.Error()); return }
	jsonResp(w, 200, planos)
}

func (h *Handler) handleCarregarHistorico(w http.ResponseWriter, r *http.Request) {
	key := r.URL.Query().Get("key")
	if key == "" { jsonErr(w, 400, "key required"); return }
	p, err := h.uc.BuscarHistorico("", 0)
	_ = p
	// Try to find by iterating
	planos, _ := h.uc.ListarHistorico()
	for _, p := range planos {
		if p.ID == key || strings.Contains(key, p.TurmaKey) {
			jsonResp(w, 200, p)
			return
		}
	}
	jsonErr(w, 404, "Not found")
}

func (h *Handler) handleDeletarHistorico(w http.ResponseWriter, r *http.Request) {
	id := r.URL.Query().Get("id")
	if id == "" { jsonErr(w, 400, "id required"); return }
	h.uc.DeletarHistorico(id)
	jsonResp(w, 200, domain.APIResponse{Sucesso: true})
}

func (h *Handler) handleLimparHistorico(w http.ResponseWriter, r *http.Request) {
	if r.Method != "POST" { jsonErr(w, 405, "Method not allowed"); return }
	h.uc.DeletarTodoHistorico()
	jsonResp(w, 200, domain.APIResponse{Sucesso: true})
}

func (h *Handler) handleBanco(w http.ResponseWriter, r *http.Request) {
	if r.Method == "POST" {
		var item domain.ConteudoItem
		if err := decodeJSON(r, &item); err != nil { jsonErr(w, 400, "Invalid"); return }
		if item.ID == 0 { item.ID = float64(time.Now().UnixNano()) }
		if item.CriadoEm == "" { item.CriadoEm = time.Now().Format(time.RFC3339) }
		h.uc.SalvarConteudo(item)
		jsonResp(w, 200, domain.APIResponse{Sucesso: true})
		return
	}
	items, err := h.uc.ListarConteudos()
	if err != nil { jsonErr(w, 500, err.Error()); return }
	jsonResp(w, 200, items)
}

func (h *Handler) handleSalvarBancoAuto(w http.ResponseWriter, r *http.Request) {
	if r.Method != "POST" { jsonErr(w, 405, "Method not allowed"); return }
	var planos []domain.PlanoAula
	if err := decodeJSON(r, &planos); err != nil { jsonErr(w, 400, "Invalid"); return }
	count, err := h.uc.SalvarPlanosNoBanco(planos)
	if err != nil { jsonErr(w, 500, err.Error()); return }
	jsonResp(w, 200, map[string]interface{}{"sucesso": true, "count": count})
}

func (h *Handler) handleDeletarBanco(w http.ResponseWriter, r *http.Request) {
	idStr := r.URL.Query().Get("id")
	id, _ := strconv.ParseFloat(idStr, 64)
	h.uc.DeletarConteudo(id)
	jsonResp(w, 200, domain.APIResponse{Sucesso: true})
}

func (h *Handler) handleLimparBanco(w http.ResponseWriter, r *http.Request) {
	if r.Method != "POST" { jsonErr(w, 405, "Method not allowed"); return }
	h.uc.DeletarTodosConteudos()
	jsonResp(w, 200, domain.APIResponse{Sucesso: true})
}

func (h *Handler) handleRelatorio(w http.ResponseWriter, r *http.Request) {
	bim := r.URL.Query().Get("bim")
	turma := r.URL.Query().Get("turma")
	result, err := h.uc.GerarRelatorio(bim, turma)
	if err != nil { jsonErr(w, 500, err.Error()); return }
	jsonResp(w, 200, result)
}

func (h *Handler) handleBackupExport(w http.ResponseWriter, r *http.Request) {
	backup, err := h.uc.ExportarBackup()
	if err != nil { jsonErr(w, 500, err.Error()); return }
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Content-Disposition", fmt.Sprintf("attachment; filename=backup-plano-facil-%s.json", time.Now().Format("2006-01-02")))
	json.NewEncoder(w).Encode(backup)
}

func (h *Handler) handleBackupImport(w http.ResponseWriter, r *http.Request) {
	if r.Method != "POST" { jsonErr(w, 405, "Method not allowed"); return }
	var payload domain.BackupPayload
	if err := decodeJSON(r, &payload); err != nil { jsonErr(w, 400, "Invalid"); return }
	count, err := h.uc.ImportarBackup(payload)
	if err != nil { jsonErr(w, 500, err.Error()); return }
	jsonResp(w, 200, map[string]interface{}{"sucesso": true, "count": count})
}

func (h *Handler) handleReset(w http.ResponseWriter, r *http.Request) {
	if r.Method != "POST" { jsonErr(w, 405, "Method not allowed"); return }
	h.uc.DeletarTodoHistorico()
	h.uc.DeletarTodosConteudos()
	jsonResp(w, 200, domain.APIResponse{Sucesso: true})
}

// Static file server
func (h *Handler) ServeStatic() http.Handler {
	fs := http.FileServer(http.Dir(filepath.Join("web", "static")))
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if strings.HasPrefix(r.URL.Path, "/static/") {
			r.URL.Path = strings.TrimPrefix(r.URL.Path, "/static")
			fs.ServeHTTP(w, r)
			return
		}
		h.ServeHTTP(w, r)
	})
}

// Ensure imports are used
var _ = os.Stdin
var _ = time.Now
''')

# ─── cmd/server/main.go ─────────────────────────────────────────────
w("cmd/server/main.go", r'''package main

import (
	"fmt"
	"log"
	"net/http"
	"os"

	"planofacil/internal/handler"
	"planofacil/internal/repository"
	"planofacil/internal/usecase"
	"planofacil/internal/ia"
)

func main() {
	port := os.Getenv("PORT")
	if port == "" { port = "3000" }

	dataDir := "data"
	os.MkdirAll(dataDir, 0755)

	repo, err := repository.NewJSONRepository(dataDir)
	if err != nil { log.Fatal("Failed to initialize repository:", err) }

	aiService := ia.NewMockService()
	uc := usecase.NewPlanoUseCase(repo, aiService)
	h := handler.NewHandler(uc)

	fmt.Printf("Plano Facil server running on http://localhost:%s\n", port)
	fmt.Printf("  Press Ctrl+C to stop\n")

	http.Handle("/", h.ServeStatic())
	if err := http.ListenAndServe(":"+port, nil); err != nil {
		log.Fatal("Server error:", err)
	}
}
''')

print("\nAll Go files generated successfully!")
print("Run: go mod tidy && go run cmd/server/main.go")