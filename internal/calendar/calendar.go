package calendar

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
