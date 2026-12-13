const ISO_REVIEW_DATA = {
  "screening": "record_id,batch,database,year,doi,reviewer_1,reviewer_2,consensus,exclusion_reason,full_text_status\nR001,Kappa sample,Scopus,2022,10.37394/23203.2022.17.42,Exclude,Exclude,Exclude,Out of scope,Excluded at title and abstract\nR002,Remaining records,Scopus,2022,10.51173/jt.v4i3.514,Include,Include,Include,,Assessed and coded\nR003,Remaining records,Scopus,2025,10.31026/j.eng.2025.11.11,Include,Include,Include,,Assessed and coded\nR004,Kappa sample,Scopus,2020,10.1088/1757-899x/753/5/052062,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR005,Kappa sample,Scopus,2021,10.1109/sist50301.2021.9465900,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR006,Calibration,Scopus,2025,10.22495/cbsrv6i3art7,Exclude,Doubt,Doubt,Standard mentioned only in passing,No recorded full-text decision\nR007,Remaining records,Scopus,2023,10.1007/978-3-031-34629-3_19,Exclude,Exclude,Exclude,Out of scope,Excluded at title and abstract\nR008,Remaining records,Scopus,2022,10.1108/ijqrm-10-2020-0353,Include,Include,Include,,Assessed and coded\nR009,Calibration,Scopus,2026,10.1108/ijoa-05-2025-5499,Include,Include,Include,,Assessed and coded\nR010,Kappa sample,Scopus,2020,,Include,Include,Include,,Assessed and coded\nR011,Calibration,Scopus,2026,10.1088/1755-1315/1672/1/012039,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR012,Kappa sample,Scopus,2022,10.15388/22-infor488,Exclude,Doubt,Doubt,Out of scope,No recorded full-text decision\nR013,Kappa sample,Scopus,2024,10.1016/j.plas.2023.100105,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR014,Calibration,Scopus,2022,10.1109/comsci55378.2022.9912583,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR015,Kappa sample,Scopus,2026,10.1108/bij-01-2025-0071,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR016,Kappa sample,Scopus,2024,,Exclude,Exclude,Exclude,Ineligible document type,Excluded at title and abstract\nR017,Kappa sample,Scopus,2025,10.1177/21582440251355046,Include,Include,Include,,Assessed and coded\nR018,Kappa sample,Scopus,2024,10.56294/sctconf2024928,Include,Include,Include,,Assessed and coded\nR019,Calibration,Scopus,2023,10.26668/businessreview/2023.v8i4.1293,Include,Include,Include,,Assessed and coded\nR020,Kappa sample,Scopus,2022,10.1186/s44147-022-00112-5,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR021,Remaining records,Scopus,2025,10.1038/s41598-025-19170-9,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR022,Kappa sample,Scopus,2021,10.3390/sym13050763,Exclude,Exclude,Exclude,Ineligible document type,Excluded at title and abstract\nR023,Kappa sample,Scopus,2026,10.1109/sist61674.2026.11596320,Exclude,Exclude,Exclude,Ineligible document type,Excluded at title and abstract\nR024,Kappa sample,Scopus,2026,10.1080/17581206.2026.2697787,Exclude,Exclude,Exclude,Abstract or full text unavailable,Excluded at title and abstract\nR025,Kappa sample,Scopus,2024,10.14569/ijacsa.2024.0150697,Exclude,Exclude,Exclude,Out of scope,Excluded at title and abstract\nR026,Kappa sample,Scopus,2021,10.19255/jmpm02607,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR027,Remaining records,Scopus,2024,10.1007/978-3-031-59703-9_3,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR028,Remaining records,Scopus,2020,10.1109/ice/itmc49519.2020.9198632,Exclude,Exclude,Exclude,Ineligible document type,Excluded at title and abstract\nR029,Remaining records,Scopus,2021,10.1016/j.procs.2021.12.088,Exclude,Doubt,Doubt,Abstract or full text unavailable,No recorded full-text decision\nR030,Remaining records,Scopus,2026,10.18687/laccei2026.1.1.2723,Exclude,Exclude,Exclude,Ineligible document type,Excluded at title and abstract\nR031,Kappa sample,Scopus,2026,10.1007/978-3-031-93580-0_1,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR032,Kappa sample,Scopus,2024,10.1051/e3sconf/202456701013,Exclude,Exclude,Exclude,Out of scope,Excluded at title and abstract\nR033,Kappa sample,Scopus,2023,10.1177/87569728231152419,Include,Include,Include,,Assessed and coded\nR034,Remaining records,Lens,2026,10.26425/3034-6916-2025-1-4-23-35,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR035,Kappa sample,Lens,2020,10.54660/.ijmrge.2020.1.2.183-192,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR036,Kappa sample,Lens,2020,10.36627/2075-1214-2020-2-2-146-153,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR037,Kappa sample,Lens,2023,10.31649/ins.2023.1.133.139,Exclude,Exclude,Exclude,Out of scope,Excluded at title and abstract\nR038,Kappa sample,Lens,2023,10.33412/rev-ric.v9.1.3660,Include,Doubt,Include,,Assessed and coded\nR039,Remaining records,Lens,2021,10.32347/2412-9933.2021.45.43-49,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR040,Kappa sample,Lens,2025,10.54929/3041-2390-2025-04-01-12,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR041,Kappa sample,Lens,2021,10.18041/1909-2458/ingeniare.27.6613,Exclude,Exclude,Exclude,Ineligible document type,Excluded at title and abstract\nR042,Kappa sample,Lens,2025,10.7759/cureus.100512,Exclude,Exclude,Exclude,Out of scope,Excluded at title and abstract\nR043,Kappa sample,Lens,2024,10.46799/ijssr.v4i10.1087,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR044,Kappa sample,Lens,2022,10.33111/mise.102.10,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR045,Kappa sample,Lens,2022,10.53730/ijhs.v6ns4.12209,Include,Exclude,Exclude,,Excluded at title and abstract\nR046,Kappa sample,Lens,2026,10.5281/zenodo.19819026; 10.5281/zenodo.19819027; 10.5281/zenodo.19819332; 10.5281/zenodo.19819663; 10.5281/zenodo.19819733,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR047,Kappa sample,Lens,2020,10.33552/ctcse.2020.05.000620,Exclude,Exclude,Exclude,Abstract or full text unavailable,Excluded at title and abstract\nR048,Kappa sample,Lens,2023,10.32782/2224-6282/188-24,Exclude,Exclude,Exclude,Ineligible document type,Excluded at title and abstract\nR049,Remaining records,Lens,2026,10.5281/zenodo.21739575; 10.5281/zenodo.21739576; 10.5281/zenodo.21739676; 10.5281/zenodo.21739886,Exclude,Exclude,Exclude,Out of scope,Excluded at title and abstract\nR050,Kappa sample,Lens,2025,10.14710/mkts.v31i2.75681,Include,Include,Include,,Assessed and coded\nR051,Kappa sample,Lens,2022,10.51965/20767919_2022_2_1_23,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR052,Remaining records,Lens,2026,10.5281/zenodo.19820354; 10.5281/zenodo.19820355; 10.5281/zenodo.19820480,Exclude,Exclude,Exclude,Out of scope,Excluded at title and abstract\nR053,Kappa sample,Lens,2026,10.21045/1811-0185-2026-9-134-140,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR054,Kappa sample,Lens,2021,10.30525/978-9934-26-076-6-1,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR055,Remaining records,Lens,2023,10.32347/2412-9933.2023.55.38-45,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR056,Kappa sample,Lens,2020,10.33422/6th.omeaconf.2020.09.213,Doubt,Include,Include,,Assessed and coded\nR057,Remaining records,Lens,2026,10.32782/business-navigator.85-95,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR058,Kappa sample,Lens,2021,10.62456/jmem.2021.03.031,Include,Include,Include,,Assessed and coded\nR059,Kappa sample,Lens,2025,10.32782/easterneurope.47-8,Exclude,Exclude,Exclude,Abstract or full text unavailable,Excluded at title and abstract\nR060,Calibration,Lens,2021,10.18041/1909-2458/ingeniare.27.6618,Include,Include,Include,,Assessed and coded\nR061,Kappa sample,Lens,2026,10.65631/jfd.1(37).2026.40,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR062,Kappa sample,Lens,2024,10.36059/978-966-397-365-4-29,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR063,Kappa sample,Lens,2026,10.5281/zenodo.19819750; 10.5281/zenodo.19819751; 10.5281/zenodo.19819880,Exclude,Exclude,Exclude,Out of scope,Excluded at title and abstract\nR064,Kappa sample,Lens,2022,10.47750/jett.2022.13.05.047,Include,Include,Include,,Assessed and coded\nR065,Kappa sample,Lens,2025,10.56889/ovfe2820,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR066,Kappa sample,Lens,2026,10.5281/zenodo.20055866; 10.5281/zenodo.20055867,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR067,Calibration,Lens,2022,10.37279/2519-4453-2021-4-91-101,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR068,Kappa sample,Lens,2025,10.30785/mbud.1661373,Include,Include,Include,,Assessed and coded\nR069,Kappa sample,Lens,2023,10.32347/2707-501x.2023.52(2).250-268,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR070,Remaining records,Lens,2026,10.67294/askcb935,Exclude,Exclude,Exclude,Out of scope,Excluded at title and abstract\nR071,Kappa sample,Lens,2022,10.1088/1757-899x/1218/1/012036,Exclude,Exclude,Exclude,Out of scope,Excluded at title and abstract\nR072,Kappa sample,Lens,2024,10.52058/3041-1254-2024-4(4)-307-317,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR073,Kappa sample,Lens,2024,10.32782/business-navigator.77-6,Exclude,Exclude,Exclude,Out of scope,Excluded at title and abstract\nR074,Kappa sample,Lens,2026,10.34218/jciet_12_01_001,Include,Include,Include,,Assessed and coded\nR075,Kappa sample,Lens,2025,10.31926/recent.2025.77.282,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR076,Remaining records,Lens,2025,10.52340/gs.2025.07.03.33,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR077,Remaining records,Lens,2022,10.51173/jt.v4i4.515,Include,Include,Include,,Assessed and coded\nR078,Remaining records,Lens,2021,10.24215/23143738e093,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR079,Kappa sample,Lens,2026,10.52076/eacad-v7i2.708,Exclude,Exclude,Exclude,Out of scope,Excluded at title and abstract\nR080,Kappa sample,Lens,2026,10.32347/2412-9933.2026.65.14-21,Exclude,Exclude,Exclude,Out of scope,Excluded at title and abstract\nR081,Kappa sample,Lens,2024,10.1111/gove.12904,Exclude,Exclude,Exclude,Ineligible document type,Excluded at title and abstract\nR082,Kappa sample,Lens,2024,10.32347/2412-9933.2024.57.51-61,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR083,Calibration,Lens,2025,10.26565/2311-2379-2025-108-13,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR084,Calibration,Lens,2026,10.14498/tech.2026.1.3,Exclude,Doubt,Doubt,Ineligible document type,No recorded full-text decision\nR085,Remaining records,Lens,2021,10.20998/2413-3000.2021.3.5,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR086,Kappa sample,Lens,2023,10.26754/cinaic.2023.0094,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR087,Remaining records,Lens,2023,10.18287/2542-0461-2023-14-1-7-18,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR088,Remaining records,Lens,2023,10.3280/pm2023-053010,Exclude,Doubt,Doubt,Ineligible document type,No recorded full-text decision\nR089,Calibration,Lens,2025,10.32347/2412-9933.2025.64.128-137,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR090,Kappa sample,Lens,2026,10.30686/1609-9192-2026-4-74-82,Exclude,Exclude,Exclude,Out of scope,Excluded at title and abstract\nR091,Kappa sample,Lens,2026,10.31732/2663-2209-2026-83-242-255,Exclude,Exclude,Exclude,Out of scope,Excluded at title and abstract\nR092,Kappa sample,Lens,2026,10.35992/pdm.v7i2.4149.,Include,Include,Include,,Assessed and coded\nR093,Remaining records,Lens,2020,,Include,Include,Include,,Assessed and coded\nR094,Remaining records,Lens,2020,,Exclude,Doubt,Doubt,Out of scope,No recorded full-text decision\nR095,Remaining records,Lens,2020,,Exclude,Exclude,Exclude,Standard mentioned only in passing,Excluded at title and abstract\nR096,Remaining records,Lens,2021,,Exclude,Exclude,Exclude,Ineligible document type,Excluded at title and abstract\n",
  "coding": "record_id,database,year,content,construct,reliability,criterion,d1_governance,d2_business_case,d3_life_cycle,d4_integrated_planning,d5_resources,d6_stakeholders,d7_risks,d8_control,d9_organizational_change,d10_benefits\nR002,Scopus,2022,1,0,1,0,0,0,0,1,0,0,1,1,0,0\nR003,Scopus,2025,1,0,0,0,0,0,1,1,0,1,0,1,0,0\nR008,Scopus,2022,1,0,0,0,1,1,1,1,0,1,0,1,0,1\nR009,Scopus,2026,1,0,0,0,1,1,1,1,0,0,0,1,0,1\nR010,Scopus,2020,1,0,0,0,1,1,1,1,1,1,0,1,0,0\nR017,Scopus,2025,1,0,0,0,1,1,1,1,0,0,0,1,0,1\nR018,Scopus,2024,1,0,0,0,1,1,1,1,1,0,0,1,0,0\nR019,Scopus,2023,1,0,0,0,1,1,1,1,0,0,0,1,0,0\nR033,Scopus,2023,1,0,0,0,1,1,0,1,0,1,1,0,0,1\nR038,Lens,2023,1,1,1,0,1,1,1,1,1,1,1,1,0,0\nR050,Lens,2025,1,0,0,0,1,1,1,1,1,1,1,1,0,0\nR056,Lens,2020,1,0,0,0,1,1,1,1,0,0,0,1,0,0\nR058,Lens,2021,1,0,0,0,0,0,0,0,0,0,1,1,0,0\nR060,Lens,2021,1,0,0,0,1,1,1,1,0,0,0,1,0,0\nR064,Lens,2022,1,0,0,0,0,0,0,0,0,0,0,1,0,0\nR068,Lens,2025,1,0,0,0,1,1,1,1,0,0,0,1,0,0\nR074,Lens,2026,1,0,0,0,1,1,1,1,1,1,0,1,0,0\nR077,Lens,2022,1,0,0,0,1,1,1,1,0,0,0,1,0,0\nR092,Lens,2026,1,0,0,0,1,1,1,1,1,1,0,1,0,0\nR093,Lens,2020,1,0,0,0,0,0,0,0,0,0,0,1,0,0\n",
  "queries": "database,interface,search_query,search_date_status\nScopus,Advanced Search,\"TITLE-ABS-KEY((\"\"ISO 21500\"\" OR \"\"ISO21500\"\" OR \"\"ISO 21500:2021\"\" OR \"\"ISO 21502\"\" OR \"\"ISO 21502:2020\"\" OR \"\"ISO 10006\"\" OR \"\"ISO 10006:2017\"\") AND project*) AND PUBYEAR > 2019 AND PUBYEAR < 2027\",To be confirmed\nLens,Scholarly Works,\"(title:(\"\"ISO 21500\"\" OR \"\"ISO21500\"\" OR \"\"ISO 21500:2021\"\" OR \"\"ISO 21502\"\" OR \"\"ISO 21502:2020\"\" OR \"\"ISO 10006\"\" OR \"\"ISO 10006:2017\"\") OR abstract:(\"\"ISO 21500\"\" OR \"\"ISO21500\"\" OR \"\"ISO 21500:2021\"\" OR \"\"ISO 21502\"\" OR \"\"ISO 21502:2020\"\" OR \"\"ISO 10006\"\" OR \"\"ISO 10006:2017\"\")) AND (title:(project*) OR abstract:(project*))\",To be confirmed\n",
  "audit": {
    "identification": {
      "by_database": {
        "Scopus": {
          "identified": 81,
          "ineligible_document_type": 12,
          "missing_lens_type_outside_period": 0,
          "ineligible_language": 5,
          "outside_2020_2026": 31,
          "eligible_before_deduplication": 33,
          "duplicates": 0,
          "manual_screening": 33
        },
        "Lens": {
          "identified": 254,
          "ineligible_document_type": 68,
          "missing_lens_type_outside_period": 56,
          "ineligible_language": 0,
          "outside_2020_2026": 42,
          "eligible_before_deduplication": 88,
          "duplicates": 25,
          "manual_screening": 63
        }
      },
      "total": {
        "identified": 335,
        "ineligible_document_type": 80,
        "ineligible_language": 5,
        "outside_2020_2026": 73,
        "missing_lens_type_outside_period": 56,
        "eligible_before_deduplication": 121,
        "duplicates": 25,
        "manual_screening": 96
      }
    },
    "screening": {
      "records_screened": 96,
      "excluded": 70,
      "exclusion_reasons": {
        "Standard mentioned only in passing": 41,
        "Out of scope": 16,
        "Ineligible document type": 9,
        "Abstract or full text unavailable": 3,
        "Reason not recorded": 1
      },
      "reports_sought": 26,
      "reports_not_retrieved_recorded": 0,
      "reports_assessed_and_coded": 20,
      "reports_excluded_after_full_text_recorded": 0,
      "reports_without_full_text_decision": [
        "R006",
        "R012",
        "R029",
        "R084",
        "R088",
        "R094"
      ],
      "included": 20
    },
    "agreement": {
      "all_records": {
        "n": 96,
        "both_include": 20,
        "r1_only": 1,
        "r2_only": 6,
        "both_exclude": 69,
        "observed_agreement": 0.9270833333333334,
        "expected_agreement": 0.62890625,
        "kappa": 0.8035087719298246,
        "standard_error": 0.07150781926377904,
        "ci95": [
          0.6633534461728177,
          0.9436640976868316
        ],
        "pabak": 0.8541666666666667
      },
      "Calibration": {
        "n": 10,
        "both_include": 3,
        "r1_only": 0,
        "r2_only": 2,
        "both_exclude": 5,
        "observed_agreement": 0.8,
        "expected_agreement": 0.5,
        "kappa": 0.6000000000000001,
        "standard_error": 0.25298221281347033,
        "ci95": [
          0.10415486288559828,
          1.0958451371144018
        ],
        "pabak": 0.6000000000000001
      },
      "Kappa sample": {
        "n": 60,
        "both_include": 12,
        "r1_only": 1,
        "r2_only": 1,
        "both_exclude": 46,
        "observed_agreement": 0.9666666666666667,
        "expected_agreement": 0.6605555555555556,
        "kappa": 0.9018003273322422,
        "standard_error": 0.06827055192999741,
        "ci95": [
          0.7679900455494473,
          1.0356106091150372
        ],
        "pabak": 0.9333333333333333
      },
      "Remaining records": {
        "n": 26,
        "both_include": 5,
        "r1_only": 0,
        "r2_only": 3,
        "both_exclude": 18,
        "observed_agreement": 0.8846153846153846,
        "expected_agreement": 0.6183431952662722,
        "kappa": 0.6976744186046511,
        "standard_error": 0.16416913631432076,
        "ci95": [
          0.3759029114285824,
          1.0194459257807198
        ],
        "pabak": 0.7692307692307692
      }
    },
    "charting": {
      "included_by_database": {
        "Scopus": 9,
        "Lens": 11
      },
      "validity_counts": {
        "content": 20,
        "construct": 1,
        "reliability": 2,
        "criterion": 0
      },
      "validity_index_distribution": {
        "1": 18,
        "2": 1,
        "3": 1
      },
      "domain_coverage": {
        "d1_governance": {
          "n": 15,
          "percent": 75.0,
          "wilson_ci95": [
            0.531299122381256,
            0.8881382985923343
          ]
        },
        "d2_business_case": {
          "n": 15,
          "percent": 75.0,
          "wilson_ci95": [
            0.531299122381256,
            0.8881382985923343
          ]
        },
        "d3_life_cycle": {
          "n": 15,
          "percent": 75.0,
          "wilson_ci95": [
            0.531299122381256,
            0.8881382985923343
          ]
        },
        "d4_integrated_planning": {
          "n": 17,
          "percent": 85.0,
          "wilson_ci95": [
            0.6395811352592431,
            0.9476312541037835
          ]
        },
        "d5_resources": {
          "n": 6,
          "percent": 30.0,
          "wilson_ci95": [
            0.1454772448676043,
            0.5189728183535235
          ]
        },
        "d6_stakeholders": {
          "n": 8,
          "percent": 40.0,
          "wilson_ci95": [
            0.21880653237281705,
            0.6134184992377469
          ]
        },
        "d7_risks": {
          "n": 5,
          "percent": 25.0,
          "wilson_ci95": [
            0.11186170140766569,
            0.468700877618744
          ]
        },
        "d8_control": {
          "n": 19,
          "percent": 95.0,
          "wilson_ci95": [
            0.763868806553258,
            0.9911185511992047
          ]
        },
        "d9_organizational_change": {
          "n": 0,
          "percent": 0.0,
          "wilson_ci95": [
            0,
            0.16112515805281938
          ]
        },
        "d10_benefits": {
          "n": 4,
          "percent": 20.0,
          "wilson_ci95": [
            0.08065766257979806,
            0.41601743225189364
          ]
        }
      }
    }
  },
  "flow": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"975\" height=\"643\" viewBox=\"0 0 975 643\" role=\"img\" aria-labelledby=\"flow-title\" font-family=\"Arial,sans-serif\" font-size=\"15\" fill=\"#162d45\">\n<title id=\"flow-title\">PRISMA 2020 flow for the ISO project management alignment review</title>\n<style>.arrow{fill:none;stroke:#234669;stroke-width:1.5;marker-end:url(#arrow)}</style>\n<defs><marker id=\"arrow\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"4\" orient=\"auto\"><path d=\"M0 0L8 4L0 8Z\" fill=\"#234669\"/></marker></defs>\n<rect width=\"975\" height=\"643\" fill=\"#fff\"/>\n<text x=\"25\" y=\"33\" font-size=\"21\" font-weight=\"bold\">PRISMA 2020 flow for the ISO alignment review</text>\n<rect x=\"25\" y=\"58\" width=\"390\" height=\"93\" rx=\"6\" fill=\"#f6f9fd\" stroke=\"#234669\"/>\n<text x=\"39\" y=\"85\" font-weight=\"bold\">Records identified from databases (n = 335)</text>\n<text x=\"39\" y=\"108\" font-weight=\"normal\">Scopus (n = 81)</text>\n<text x=\"39\" y=\"131\" font-weight=\"normal\">Lens (n = 254)</text>\n<rect x=\"460\" y=\"58\" width=\"490\" height=\"139\" rx=\"6\" fill=\"#f6f9fd\" stroke=\"#234669\"/>\n<text x=\"474\" y=\"85\" font-weight=\"bold\">Duplicates removed (n = 25)</text>\n<text x=\"474\" y=\"108\" font-weight=\"normal\">Marked ineligible by automation (n = 158)</text>\n<text x=\"474\" y=\"131\" font-weight=\"normal\">Document type = 80, language = 5, period = 73</text>\n<text x=\"474\" y=\"154\" font-weight=\"normal\">Removed for other reasons (n = 56)</text>\n<text x=\"474\" y=\"177\" font-weight=\"normal\">Lens records outside the period with missing type</text>\n<path d=\"M415 81H456\" class=\"arrow\"/>\n<rect x=\"25\" y=\"221\" width=\"390\" height=\"47\" rx=\"6\" fill=\"#f6f9fd\" stroke=\"#234669\"/>\n<text x=\"39\" y=\"248\" font-weight=\"bold\">Records screened (n = 96)</text>\n<rect x=\"460\" y=\"221\" width=\"490\" height=\"162\" rx=\"6\" fill=\"#f6f9fd\" stroke=\"#234669\"/>\n<text x=\"474\" y=\"248\" font-weight=\"bold\">Records excluded (n = 70)</text>\n<text x=\"474\" y=\"271\" font-weight=\"normal\">Standard mentioned only in passing (n = 41)</text>\n<text x=\"474\" y=\"294\" font-weight=\"normal\">Out of scope (n = 16)</text>\n<text x=\"474\" y=\"317\" font-weight=\"normal\">Ineligible document type (n = 9)</text>\n<text x=\"474\" y=\"340\" font-weight=\"normal\">Abstract or full text unavailable (n = 3)</text>\n<text x=\"474\" y=\"363\" font-weight=\"normal\">Reason not recorded (n = 1)</text>\n<path d=\"M415 244H456\" class=\"arrow\"/>\n<path d=\"M220 151V217\" class=\"arrow\"/>\n<rect x=\"25\" y=\"407\" width=\"390\" height=\"47\" rx=\"6\" fill=\"#f6f9fd\" stroke=\"#234669\"/>\n<text x=\"39\" y=\"434\" font-weight=\"bold\">Reports sought for retrieval (n = 26)</text>\n<rect x=\"460\" y=\"407\" width=\"490\" height=\"70\" rx=\"6\" fill=\"#f6f9fd\" stroke=\"#234669\"/>\n<text x=\"474\" y=\"434\" font-weight=\"bold\">Reports not retrieved (n = 0 recorded)</text>\n<text x=\"474\" y=\"457\" font-weight=\"normal\">Reports without a recorded full-text decision (n = 6)</text>\n<path d=\"M415 430H456\" class=\"arrow\"/>\n<path d=\"M220 268V403\" class=\"arrow\"/>\n<rect x=\"25\" y=\"501\" width=\"390\" height=\"47\" rx=\"6\" fill=\"#f6f9fd\" stroke=\"#234669\"/>\n<text x=\"39\" y=\"528\" font-weight=\"bold\">Reports assessed and coded (n = 20)</text>\n<rect x=\"460\" y=\"501\" width=\"490\" height=\"47\" rx=\"6\" fill=\"#f6f9fd\" stroke=\"#234669\"/>\n<text x=\"474\" y=\"528\" font-weight=\"bold\">Reports excluded after full-text assessment (n = 0)</text>\n<path d=\"M415 524H456\" class=\"arrow\"/>\n<path d=\"M220 454V497\" class=\"arrow\"/>\n<rect x=\"25\" y=\"572\" width=\"390\" height=\"47\" rx=\"6\" fill=\"#f6f9fd\" stroke=\"#234669\"/>\n<text x=\"39\" y=\"599\" font-weight=\"bold\">Documents included (n = 20)</text>\n<path d=\"M220 548V568\" class=\"arrow\"/>\n</svg>\n"
};
